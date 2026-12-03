import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import crypto from "node:crypto";
import { z } from "zod";
import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";
import { config } from "../config.js";
import { redisClient } from "../lib/redis.js";

type Provider = "password" | "google" | "apple";

interface UserRecord {
  id: string;
  name: string;
  email: string | null;
  emailVerified: boolean;
  avatar: string | null;
  providers: Provider[];
  passwordHash?: string;
  googleSub?: string;
  appleSub?: string;
  /** 每次凭证发生安全相关变化时递增，使旧会话失效 */
  sessionVersion: number;
  createdAt: string;
}

interface SessionRecord { userId: string; v: number; }

const SESSION_TTL_SEC = 60 * 60 * 24 * 30;
const LOGIN_WINDOW_SEC = 15 * 60;
const LOGIN_MAX_FAILURES = 10;
const NONCE_TTL_SEC = 10 * 60;

const K = {
  user: (id: string) => `mooncellic:user:${id}`,
  email: (email: string) => `mooncellic:user-email:${email}`,
  google: (sub: string) => `mooncellic:user-google:${sub}`,
  apple: (sub: string) => `mooncellic:user-apple:${sub}`,
  session: (tokenHash: string) => `mooncellic:session:${tokenHash}`,
  loginFail: (ip: string, email: string) => `mooncellic:auth-fail:${ip}:${email}`,
  nonce: (provider: string, nonce: string) => `mooncellic:oauth-nonce:${provider}:${nonce}`
};

const GOOGLE_JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const APPLE_JWKS = createRemoteJWKSet(new URL("https://appleid.apple.com/auth/keys"));

/* ---------- helpers ---------- */

const sha256 = (v: string) => crypto.createHash("sha256").update(v).digest("hex");
const normalizeEmail = (email: string) => email.trim().toLowerCase();

function scryptAsync(password: string, salt: Buffer, keylen: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password.normalize("NFKC"), salt, keylen, { N: 16384, r: 8, p: 1 }, (err, key) => (err ? reject(err) : resolve(key)));
  });
}

async function hashPassword(password: string) {
  const salt = crypto.randomBytes(16);
  const key = await scryptAsync(password, salt, 64);
  return `scrypt$${salt.toString("base64")}$${key.toString("base64")}`;
}

async function verifyPassword(password: string, stored: string | undefined) {
  if (!stored) return false;
  const [scheme, saltB64, keyB64] = stored.split("$");
  if (scheme !== "scrypt" || !saltB64 || !keyB64) return false;
  const expected = Buffer.from(keyB64, "base64");
  const actual = await scryptAsync(password, Buffer.from(saltB64, "base64"), expected.length);
  return crypto.timingSafeEqual(actual, expected);
}

// 用于用户不存在时也执行一次哈希，避免通过响应时间探测邮箱是否注册
const DUMMY_HASH_PROMISE = hashPassword(crypto.randomBytes(16).toString("hex"));

async function readJson<T>(key: string): Promise<T | null> {
  const raw = await redisClient.get(key);
  if (!raw) return null;
  try { return JSON.parse(raw) as T; } catch { return null; }
}

const saveUser = (u: UserRecord) => redisClient.set(K.user(u.id), JSON.stringify(u));

async function findUserBy(indexKey: string) {
  const id = await redisClient.get(indexKey);
  return id ? readJson<UserRecord>(K.user(id)) : null;
}

function publicUser(u: UserRecord) {
  return { id: u.id, name: u.name, email: u.email, avatar: u.avatar, providers: u.providers };
}

async function issueSession(u: UserRecord) {
  const token = crypto.randomBytes(32).toString("base64url");
  const session: SessionRecord = { userId: u.id, v: u.sessionVersion };
  await redisClient.set(K.session(sha256(token)), JSON.stringify(session), "EX", SESSION_TTL_SEC);
  return { token, user: publicUser(u) };
}

function bearerToken(req: FastifyRequest) {
  const h = req.headers.authorization;
  if (!h || !h.startsWith("Bearer ")) return null;
  const token = h.slice(7).trim();
  return token.length >= 20 && token.length <= 200 ? token : null;
}

export async function getAuthedUser(req: FastifyRequest) {
  const token = bearerToken(req);
  if (!token) return null;
  const session = await readJson<SessionRecord>(K.session(sha256(token)));
  if (!session) return null;
  const user = await readJson<UserRecord>(K.user(session.userId));
  if (!user || user.sessionVersion !== session.v) return null;
  return user;
}

/** 一次性 nonce：同一个 ID Token 不能被重放 */
async function consumeNonce(provider: string, nonce: string) {
  const key = K.nonce(provider, sha256(nonce));
  if (await redisClient.get(key)) return false;
  await redisClient.set(key, "1", "EX", NONCE_TTL_SEC);
  return true;
}

function nonceMatches(payload: JWTPayload, nonce: string) {
  const claim = typeof payload.nonce === "string" ? payload.nonce : "";
  if (!claim) return false;
  const a = Buffer.from(claim);
  // Apple 部分客户端会在 token 中写入 SHA-256(nonce)
  return [nonce, sha256(nonce)].some(candidate => {
    const b = Buffer.from(candidate);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}

const isTrue = (v: unknown) => v === true || v === "true";

/**
 * OAuth 登录：按 provider sub 查找 → 按已验证邮箱关联 → 新建。
 * 若关联到一个邮箱未验证的密码账号，则移除该密码并使旧会话失效，防止账号被预先抢注劫持。
 */
async function upsertOAuthUser(provider: "google" | "apple", sub: string, info: { email: string | null; emailVerified: boolean; name: string | null; avatar: string | null }) {
  const subKey = provider === "google" ? K.google(sub) : K.apple(sub);
  const existing = await findUserBy(subKey);
  if (existing) return existing;

  const email = info.email ? normalizeEmail(info.email) : null;
  if (email && info.emailVerified) {
    const byEmail = await findUserBy(K.email(email));
    if (byEmail) {
      if (!byEmail.emailVerified) {
        delete byEmail.passwordHash;
        byEmail.providers = byEmail.providers.filter(p => p !== "password");
        byEmail.sessionVersion += 1;
        byEmail.emailVerified = true;
      }
      if (provider === "google") byEmail.googleSub = sub; else byEmail.appleSub = sub;
      if (!byEmail.providers.includes(provider)) byEmail.providers.push(provider);
      if (!byEmail.avatar && info.avatar) byEmail.avatar = info.avatar;
      await saveUser(byEmail);
      await redisClient.set(subKey, byEmail.id);
      return byEmail;
    }
  }

  const user: UserRecord = {
    id: crypto.randomUUID(),
    name: info.name?.trim() || (email ? email.split("@")[0] : provider === "apple" ? "Apple 用户" : "Google 用户"),
    email: info.emailVerified ? email : null,
    emailVerified: Boolean(email && info.emailVerified),
    avatar: info.avatar,
    providers: [provider],
    sessionVersion: 1,
    createdAt: new Date().toISOString(),
    ...(provider === "google" ? { googleSub: sub } : { appleSub: sub })
  };
  await saveUser(user);
  await redisClient.set(subKey, user.id);
  if (user.email) await redisClient.set(K.email(user.email), user.id);
  return user;
}

const fail = (reply: FastifyReply, code: number, error: string) => reply.code(code).send({ error });

/* ---------- schemas ---------- */

const registerSchema = z.object({
  name: z.string().trim().min(1).max(40),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128)
});
const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128)
});
const googleSchema = z.object({ credential: z.string().min(20).max(4096), nonce: z.string().min(16).max(128) });
const appleSchema = z.object({ idToken: z.string().min(20).max(4096), nonce: z.string().min(16).max(128), name: z.string().trim().max(80).optional() });

/* ---------- routes ---------- */

export async function registerAuthRoutes(app: FastifyInstance) {
  app.get("/api/auth/providers", async () => ({
    password: true,
    google: Boolean(config.googleClientId),
    apple: Boolean(config.appleClientId)
  }));

  app.post("/api/auth/register", async (req, reply) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) return fail(reply, 400, "INVALID_INPUT");
    const email = normalizeEmail(parsed.data.email);
    if (await redisClient.get(K.email(email))) return fail(reply, 409, "EMAIL_TAKEN");

    const user: UserRecord = {
      id: crypto.randomUUID(),
      name: parsed.data.name,
      email,
      emailVerified: false,
      avatar: null,
      providers: ["password"],
      passwordHash: await hashPassword(parsed.data.password),
      sessionVersion: 1,
      createdAt: new Date().toISOString()
    };
    await saveUser(user);
    await redisClient.set(K.email(email), user.id);
    return reply.code(201).send(await issueSession(user));
  });

  app.post("/api/auth/login", async (req, reply) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return fail(reply, 400, "INVALID_INPUT");
    const email = normalizeEmail(parsed.data.email);
    const failKey = K.loginFail(req.ip, email);
    const failures = Number((await redisClient.get(failKey)) || 0);
    if (failures >= LOGIN_MAX_FAILURES) return fail(reply, 429, "TOO_MANY_ATTEMPTS");

    const user = await findUserBy(K.email(email));
    const ok = user?.passwordHash
      ? await verifyPassword(parsed.data.password, user.passwordHash)
      : (await verifyPassword(parsed.data.password, await DUMMY_HASH_PROMISE), false);
    if (!user || !ok) {
      await redisClient.set(failKey, String(failures + 1), "EX", LOGIN_WINDOW_SEC);
      return fail(reply, 401, "INVALID_CREDENTIALS");
    }
    await redisClient.del(failKey);
    return issueSession(user);
  });

  app.post("/api/auth/oauth/google", async (req, reply) => {
    if (!config.googleClientId) return fail(reply, 503, "PROVIDER_NOT_CONFIGURED");
    const parsed = googleSchema.safeParse(req.body);
    if (!parsed.success) return fail(reply, 400, "INVALID_INPUT");
    let payload: JWTPayload;
    try {
      ({ payload } = await jwtVerify(parsed.data.credential, GOOGLE_JWKS, {
        issuer: ["https://accounts.google.com", "accounts.google.com"],
        audience: config.googleClientId
      }));
    } catch {
      return fail(reply, 401, "INVALID_TOKEN");
    }
    if (!payload.sub || !nonceMatches(payload, parsed.data.nonce)) return fail(reply, 401, "INVALID_TOKEN");
    if (!(await consumeNonce("google", parsed.data.nonce))) return fail(reply, 401, "TOKEN_REPLAYED");

    const user = await upsertOAuthUser("google", payload.sub, {
      email: typeof payload.email === "string" ? payload.email : null,
      emailVerified: isTrue(payload.email_verified),
      name: typeof payload.name === "string" ? payload.name : null,
      avatar: typeof payload.picture === "string" ? payload.picture : null
    });
    return issueSession(user);
  });

  app.post("/api/auth/oauth/apple", async (req, reply) => {
    if (!config.appleClientId) return fail(reply, 503, "PROVIDER_NOT_CONFIGURED");
    const parsed = appleSchema.safeParse(req.body);
    if (!parsed.success) return fail(reply, 400, "INVALID_INPUT");
    let payload: JWTPayload;
    try {
      ({ payload } = await jwtVerify(parsed.data.idToken, APPLE_JWKS, {
        issuer: "https://appleid.apple.com",
        audience: config.appleClientId
      }));
    } catch {
      return fail(reply, 401, "INVALID_TOKEN");
    }
    if (!payload.sub || !nonceMatches(payload, parsed.data.nonce)) return fail(reply, 401, "INVALID_TOKEN");
    if (!(await consumeNonce("apple", parsed.data.nonce))) return fail(reply, 401, "TOKEN_REPLAYED");

    // Apple 只会在用户首次授权时通过前端返回姓名
    const user = await upsertOAuthUser("apple", payload.sub, {
      email: typeof payload.email === "string" ? payload.email : null,
      emailVerified: isTrue(payload.email_verified),
      name: parsed.data.name || null,
      avatar: null
    });
    return issueSession(user);
  });

  app.get("/api/auth/me", async (req, reply) => {
    const user = await getAuthedUser(req);
    if (!user) return fail(reply, 401, "UNAUTHORIZED");
    return { user: publicUser(user) };
  });

  app.post("/api/auth/logout", async req => {
    const token = bearerToken(req);
    if (token) await redisClient.del(K.session(sha256(token)));
    return { ok: true };
  });
}

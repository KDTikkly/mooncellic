import type { FastifyInstance } from "fastify";
import crypto from "node:crypto";
import { z } from "zod";
import { redisClient } from "../lib/redis.js";
import { getAuthedUser } from "./auth.js";

const PRO_PLANS = new Set(["同行", "定制"]);

export async function registerWalletRoutes(app: FastifyInstance) {
  app.post("/api/wallet/auth/challenge", async (req, reply) => {
    const parsed = z.object({ platform: z.enum(["web", "ios"]), purpose: z.string().min(1) }).safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: "INVALID_REQUEST" });
    const challengeId = "chg_" + crypto.randomBytes(8).toString("hex");
    await redisClient.set(`mooncellic:auth:${challengeId}`, JSON.stringify(parsed.data), "EX", 120);
    return { challengeId, expiresInSec: 120, rpId: "mooncellic.com" };
  });

  app.post("/api/wallet/autopay/sign", async (req, reply) => {
    const parsed = z.object({
      plan: z.enum(["免费版", "轻行", "同行", "定制"]),
      channel: z.enum(["wechat", "alipay"]),
      singleLimit: z.number().min(100).max(20000),
      challengeId: z.string().min(4),
      authPlatform: z.enum(["web", "ios"])
    }).safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: "INVALID_PAYLOAD" });
    if (!PRO_PLANS.has(parsed.data.plan)) return reply.code(403).send({ error: "PRO_REQUIRED" });
    // 挑战必须由 /auth/challenge 签发、未过期，且只能使用一次
    const challengeKey = `mooncellic:auth:${parsed.data.challengeId}`;
    const challengeRaw = await redisClient.get(challengeKey);
    if (!challengeRaw) return reply.code(401).send({ error: "CHALLENGE_INVALID" });
    await redisClient.del(challengeKey);
    const challenge = JSON.parse(challengeRaw) as { platform: string; purpose: string };
    if (challenge.platform !== parsed.data.authPlatform || challenge.purpose !== `autopay_${parsed.data.channel}`) {
      return reply.code(401).send({ error: "CHALLENGE_MISMATCH" });
    }
    const prefix = parsed.data.channel === "wechat" ? "WX-AP-" : "ALI-AP-";
    const agreementNo = prefix + crypto.randomInt(100000, 1000000);
    const agreement = { agreementNo, channel: parsed.data.channel, singleLimit: parsed.data.singleLimit, authMethod: parsed.data.authPlatform === "web" ? "Web Passkey" : "iOS Face ID", status: "ACTIVE" };
    // 协议按用户隔离存储（原实现所有用户共用同一个 key，会互相覆盖）
    const owner = (await getAuthedUser(req))?.id ?? `anon:${parsed.data.challengeId}`;
    await redisClient.set(`mooncellic:autopay:${owner}:${parsed.data.channel}`, JSON.stringify(agreement), "EX", 86400 * 30);
    return { ok: true, agreement };
  });
}

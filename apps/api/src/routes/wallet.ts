import type { FastifyInstance } from "fastify";
import crypto from "node:crypto";
import { z } from "zod";
import { redisClient } from "../lib/redis.js";

const PRO_PLANS = new Set(["同行", "定制"]);

const challengeSchema = z.object({
  platform: z.enum(["web", "ios"]),
  purpose: z.string().min(1)
});

const autoPaySchema = z.object({
  plan: z.enum(["免费版", "轻行", "同行", "定制"]),
  channel: z.enum(["wechat", "alipay"]),
  singleLimit: z.number().min(100).max(20000),
  challengeId: z.string().min(4),
  authPlatform: z.enum(["web", "ios"])
});

const cardSchema = z.object({
  plan: z.enum(["免费版", "轻行", "同行", "定制"]),
  brand: z.string().min(2).max(24),
  holder: z.string().min(2).max(64),
  last4: z.string().regex(/^\d{4}$/),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/),
  singleLimit: z.number().min(100).max(50000)
});

export async function registerWalletRoutes(app: FastifyInstance) {
  // 1. Issue short-lived WebAuthn Passkey / iOS Face ID challenge stored in Redis (120s TTL)
  app.post("/api/wallet/auth/challenge", async (req, reply) => {
    const parsed = challengeSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: "INVALID_REQUEST" });
    const challengeId = "chg_" + crypto.randomBytes(8).toString("hex");
    const nonce = crypto.randomBytes(24).toString("base64url");
    await redisClient.set(`mooncellic:auth:${challengeId}`, JSON.stringify({ ...parsed.data, nonce }), "EX", 120);
    return { challengeId, nonce, expiresInSec: 120, rpId: "mooncellic.com" };
  });

  // 2. Pro-only WeChat/Alipay Auto-Pay signing (server-side tier enforcement!)
  app.post("/api/wallet/autopay/sign", async (req, reply) => {
    const parsed = autoPaySchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: "INVALID_PAYLOAD" });
    if (!PRO_PLANS.has(parsed.data.plan)) {
      return reply.code(403).send({
        error: "PRO_REQUIRED",
        message: "免密支付签约仅对同行 Pro / 定制 Studio 用户开放，轻行 Plus 用户请使用单次扫码支付。"
      });
    }
    const chg = await redisClient.get(`mooncellic:auth:${parsed.data.challengeId}`);
    if (!chg) return reply.code(401).send({ error: "CHALLENGE_EXPIRED" });
    await redisClient.del(`mooncellic:auth:${parsed.data.challengeId}`);

    const prefix = parsed.data.channel === "wechat" ? "WX-AP-" : "ALI-AP-";
    const agreementNo = prefix + Math.floor(100000 + Math.random() * 900000);
    const record = {
      agreementNo,
      channel: parsed.data.channel,
      singleLimit: parsed.data.singleLimit,
      authMethod: parsed.data.authPlatform === "web" ? "Web Passkey" : "iOS Face ID",
      status: "ACTIVE",
      signedAt: new Date().toISOString()
    };
    await redisClient.set(`mooncellic:autopay:${parsed.data.channel}`, JSON.stringify(record), "EX", 86400 * 30);
    return { ok: true, agreement: record };
  });

  // 3. Pro-only Tokenized Virtual Card creation (never accepts or stores raw PAN/CVC!)
  app.post("/api/wallet/cards", async (req, reply) => {
    const parsed = cardSchema.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({ error: "INVALID_CARD_TOKEN" });
    if (!PRO_PLANS.has(parsed.data.plan)) {
      return reply.code(403).send({
        error: "PRO_REQUIRED",
        message: "银行卡虚拟卡号托管仅对同行 Pro / 定制 Studio 用户开放。"
      });
    }
    const token = {
      id: "wc_" + crypto.randomBytes(6).toString("hex"),
      brand: parsed.data.brand,
      holder: parsed.data.holder.toUpperCase(),
      last4: parsed.data.last4,
      virtualLast4: String(Math.floor(1000 + Math.random() * 9000)),
      expiry: parsed.data.expiry,
      singleLimit: parsed.data.singleLimit
    };
    return { ok: true, card: token };
  });
}

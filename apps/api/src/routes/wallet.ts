import type { FastifyInstance } from "fastify";
import crypto from "node:crypto";
import { z } from "zod";
import { redisClient } from "../lib/redis.js";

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
    const prefix = parsed.data.channel === "wechat" ? "WX-AP-" : "ALI-AP-";
    const agreementNo = prefix + Math.floor(100000 + Math.random() * 900000);
    const agreement = { agreementNo, channel: parsed.data.channel, singleLimit: parsed.data.singleLimit, authMethod: parsed.data.authPlatform === "web" ? "Web Passkey" : "iOS Face ID", status: "ACTIVE" };
    await redisClient.set(`mooncellic:autopay:${parsed.data.channel}`, JSON.stringify(agreement), "EX", 86400 * 30);
    return { ok: true, agreement };
  });
}

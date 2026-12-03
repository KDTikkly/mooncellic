import Fastify from "fastify";
import cors from "@fastify/cors";
import { config } from "./config.js";
import { redisClient } from "./lib/redis.js";
import { registerAuthRoutes } from "./routes/auth.js";
import { registerWalletRoutes } from "./routes/wallet.js";
import { registerTripRoutes } from "./routes/trips.js";
import { registerInvestorRoutes } from "./routes/investors.js";
import { registerMcpRoutes } from "./routes/mcp.js";

// trustProxy：部署在反向代理 / 负载均衡之后时，req.ip 取真实客户端 IP（登录限流依赖它）
const app = Fastify({ logger: true, trustProxy: true, bodyLimit: 64 * 1024 });
await app.register(cors, { origin: config.corsOrigins, credentials: true });

app.get("/health", async () => {
  let redis: string;
  try { redis = await redisClient.ping(); } catch { redis = "unavailable"; }
  return { status: "ok", service: "mooncellic-api", redis };
});

await registerAuthRoutes(app);
await registerWalletRoutes(app);
await registerTripRoutes(app);
await registerInvestorRoutes(app);
await registerMcpRoutes(app);

try {
  await app.listen({ port: config.port, host: "0.0.0.0" });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}

import Fastify from "fastify";
import cors from "@fastify/cors";
import { config } from "./config.js";
import { redisClient } from "./lib/redis.js";
import { registerWalletRoutes } from "./routes/wallet.js";
import { registerMcpRoutes } from "./routes/mcp.js";

const app = Fastify({ logger: true });
await app.register(cors, { origin: config.corsOrigins, credentials: true });
app.get("/health", async () => ({ status: "ok", service: "mooncellic-api", redis: await redisClient.ping() }));
await registerWalletRoutes(app);
await registerMcpRoutes(app);
app.listen({ port: config.port, host: "0.0.0.0" });

import Fastify from "fastify";
import cors from "@fastify/cors";
import { config } from "./config.js";
import { redisClient } from "./lib/redis.js";
import { registerTripRoutes } from "./routes/trips.js";
import { registerWalletRoutes } from "./routes/wallet.js";
import { registerMcpRoutes } from "./routes/mcp.js";
import { registerInvestorRoutes } from "./routes/investors.js";

const app = Fastify({ logger: true });

await app.register(cors, {
  origin: config.corsOrigins,
  credentials: true
});

app.get("/health", async () => {
  const redisStatus = await redisClient.ping();
  return { status: "ok", service: "mooncellic-api", redis: redisStatus };
});

await registerTripRoutes(app);
await registerWalletRoutes(app);
await registerMcpRoutes(app);
await registerInvestorRoutes(app);

app.listen({ port: config.port, host: "0.0.0.0" }).then(() => {
  console.log(`Mooncellic API listening on :${config.port}`);
});

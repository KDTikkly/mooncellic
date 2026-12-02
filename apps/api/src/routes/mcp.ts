import type { FastifyInstance } from "fastify";
import { redisClient } from "../lib/redis.js";

export async function registerMcpRoutes(app: FastifyInstance) {
  app.post("/mcp", async req => {
    const body = (req.body || {}) as { method?: string; id?: string | number };
    if (body.method === "tools/list") {
      return {
        jsonrpc: "2.0", id: body.id ?? 1,
        result: {
          tools: [
            { name: "search_flights", description: "Search real-time airline schedules and fares" },
            { name: "search_hotels_points", description: "Compare cash vs Hyatt/Marriott points" },
            { name: "sync_itinerary", description: "Sync trip timelines across Web & Mini Program via Redis" },
            { name: "split_wallet", description: "Group expense split with single-share authorization" }
          ]
        }
      };
    }
    return { jsonrpc: "2.0", id: body.id ?? 1, result: { server: "mooncellic-mcp", version: "2.3.0", cache: await redisClient.ping() } };
  });
}

import type { FastifyInstance } from "fastify";
import { redisClient } from "../lib/redis.js";

export async function registerMcpRoutes(app: FastifyInstance) {
  app.post("/mcp", async req => {
    const body = (req.body || {}) as { method?: string; id?: string | number };
    const id = body.id ?? 1;

    if (body.method === "tools/list") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          tools: [
            { name: "search_flights", description: "Search real-time airline schedules and all-in fares" },
            { name: "search_hotels_points", description: "Compare cash rates vs. Hyatt/Marriott points value" },
            { name: "sync_itinerary", description: "Write or update live Mooncellic trip timelines synced via Redis" },
            { name: "split_wallet", description: "Calculate group splits and request single-share confirmation" }
          ]
        }
      };
    }

    const ping = await redisClient.ping();
    return {
      jsonrpc: "2.0",
      id,
      result: {
        server: "mooncellic-mcp",
        version: "2.2.0",
        cacheStatus: ping
      }
    };
  });
}

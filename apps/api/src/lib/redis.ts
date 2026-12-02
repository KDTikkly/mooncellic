import Redis from "ioredis";
import { config } from "../config.js";

class MemoryFallbackStore {
  private store = new Map<string, { value: string; expiresAt: number | null }>();
  async get(key: string): Promise<string | null> {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (entry.expiresAt && Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }
    return entry.value;
  }
  async set(key: string, value: string, mode?: string, ttlSec?: number): Promise<"OK"> {
    const expiresAt = mode === "EX" && ttlSec ? Date.now() + ttlSec * 1000 : null;
    this.store.set(key, { value, expiresAt });
    return "OK";
  }
  async del(key: string): Promise<number> {
    return this.store.delete(key) ? 1 : 0;
  }
  async ping(): Promise<string> {
    return "PONG (in-memory)";
  }
}

export type CacheClient = {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, mode?: string, ttlSec?: number): Promise<unknown>;
  del(key: string): Promise<number>;
  ping(): Promise<string>;
};

let client: CacheClient;
if (config.redisUrl) {
  const redis = new Redis(config.redisUrl, { maxRetriesPerRequest: 2, lazyConnect: true });
  redis.on("error", err => console.warn("[redis] fallback warning:", err.message));
  client = redis as unknown as CacheClient;
} else {
  client = new MemoryFallbackStore();
}

export const redisClient = client;

import { Redis } from "ioredis";
import { config } from "../config.js";

class MemoryFallbackStore {
  private store = new Map<string, { value: string; expiresAt: number | null }>();
  async get(key: string) {
    const e = this.store.get(key);
    if (!e) return null;
    if (e.expiresAt && Date.now() > e.expiresAt) { this.store.delete(key); return null; }
    return e.value;
  }
  async set(key: string, value: string, mode?: string, ttlSec?: number) {
    this.store.set(key, { value, expiresAt: mode === "EX" && ttlSec ? Date.now() + ttlSec * 1000 : null });
    return "OK";
  }
  async del(key: string) { return this.store.delete(key) ? 1 : 0; }
  async ping() { return "PONG (in-memory)"; }
}

export type CacheClient = {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, mode?: string, ttlSec?: number): Promise<unknown>;
  del(key: string): Promise<number>;
  ping(): Promise<string>;
};

export const redisClient: CacheClient = config.redisUrl
  ? (new Redis(config.redisUrl, { maxRetriesPerRequest: 2, lazyConnect: true }) as unknown as CacheClient)
  : new MemoryFallbackStore();

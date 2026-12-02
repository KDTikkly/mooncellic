export const config = {
  port: Number(process.env.PORT || 8787),
  redisUrl: process.env.REDIS_URL || "",
  databaseUrl: process.env.DATABASE_URL || "",
  corsOrigins: (process.env.CORS_ORIGIN || "http://localhost:5173,https://mooncellic.com,https://www.mooncellic.com,https://my.mooncellic.com").split(",").map(s => s.trim()).filter(Boolean)
};

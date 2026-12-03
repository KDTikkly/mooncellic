export const config = {
  port: Number(process.env.PORT || 8787),
  redisUrl: process.env.REDIS_URL || "",
  databaseUrl: process.env.DATABASE_URL || "",
  corsOrigins: (process.env.CORS_ORIGIN || "http://localhost:5173,https://mooncellic.com,https://www.mooncellic.com,https://my.mooncellic.com").split(",").map(s => s.trim()).filter(Boolean),
  /** Google OAuth Web Client ID（与前端 VITE_GOOGLE_CLIENT_ID 相同） */
  googleClientId: (process.env.GOOGLE_CLIENT_ID || "").trim(),
  /** Sign in with Apple 的 Services ID（与前端 VITE_APPLE_CLIENT_ID 相同） */
  appleClientId: (process.env.APPLE_CLIENT_ID || "").trim()
};

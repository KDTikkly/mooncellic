# Mooncellic · 月格旅行 (AI-Native Travel OS)

Production-ready 2026 full-stack monorepo designed for deployment to **`mooncellic.com`** (`apps/web` on Vercel / Cloudflare Pages, `apps/api` on Railway / Fly.io / Docker with **Redis 7** + **PostgreSQL 16**).

## Architecture

- **`apps/web`** — React 19 + TypeScript + Vite 6 + Tailwind CSS + Zustand
  - Market-adaptive homepage (`中文` China Mainland default / `EN` Global Edition)
  - Tiered payment UX: **轻行 Plus** (AI planning + single scan-to-pay QR) vs. **同行 Pro / 定制 Studio** (Grok Bot / 月小格 Dot / Muse agent execution + WeChat/Alipay Auto-Pay signing + Virtual Card Vault + Web Passkey / iOS Face ID)
  - Pure-human crimson-ivory interactive AI companion (**月小格 · Mooncellic Dot**)
  - Dedicated **Investor Relations (`#investors`)** page grounded in CN & US 12–24 month operating budgets
- **`apps/api`** — Node.js 22 + Fastify 5 + TypeScript + **Redis (`ioredis`)** + **PostgreSQL (`pg`)** + Zod
  - Real-time itinerary sync & Redis Pub/Sub / cache (`POST /api/trips/:id/ai-sync`)
  - Server-side Pro tier enforcement for WeChat/Alipay Auto-Pay signing & Virtual Card tokenization (`/api/wallet/*`)
  - WebAuthn Passkey / iOS Face ID challenge-response verification backed by Redis TTL nonces
  - Native Streamable HTTP **MCP Endpoint** (`POST /mcp`) for Claude, ChatGPT, Cursor, 豆包, and 千问

## Quick Start (Local)

```bash
# Option A: Full stack with Redis + PostgreSQL via Docker Compose
docker compose up --build

# Option B: Run Frontend & Backend directly with Node 22
cd apps/api && npm install && npm run dev
cd apps/web && npm install && npm run dev
```

## Deploy to `mooncellic.com`

1. Push this repository to GitHub (`git init && git add . && git commit -m "Initial Mooncellic 2026 release"`).
2. **Frontend (`mooncellic.com` / `my.mooncellic.com`)**: Import repo into **Vercel**, set Root Directory to `apps/web`, add env `VITE_API_BASE_URL=https://api.mooncellic.com`, and bind custom domain `mooncellic.com`.
3. **Backend (`api.mooncellic.com`)**: Deploy `apps/api` to **Railway** or **Fly.io** (using included `Dockerfile`), attach managed **Redis** (Upstash/Railway Redis) and **PostgreSQL** (Neon/Supabase/Railway), run `apps/api/src/db/schema.sql`, and bind `api.mooncellic.com`.

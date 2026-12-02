# Mooncellic · 月格旅行 (AI-Native Travel OS)

Full-feature 2026 decoupled monorepo ready for **Cloudflare Pages / Vercel (`mooncellic.com`)** + **Fastify 5 + Redis + PostgreSQL (`api.mooncellic.com`)**.

## Cloudflare Pages Setup (`apps/web`)
- **Root directory**: `apps/web`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- SPA `_redirects` is included in `apps/web/public/_redirects`.

## Backend (`apps/api`)
- Node.js 22 + Fastify 5 + `ioredis` + PostgreSQL 16 + Streamable HTTP `/mcp`.

## Contributors & Co-Developers

- **KDTikkly** — Founder, Product & Architecture
- **Gemini (Google)** — AI Co-Developer (Design System, Full-Stack Architecture, Wallet & Investor Room)
- **ChatGPT (OpenAI)** — AI Co-Developer (GitHub Workflow, Review & Deployment Ops)

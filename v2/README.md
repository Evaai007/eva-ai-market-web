# EVA AI MARKET V2 — Module 1

A new Next.js App Router foundation isolated under `v2/`. Existing production code, Worker configuration, Supabase project, customer data, and deployment settings are untouched.

## Requirements
- Node.js 20.9+
- npm 10+

## Run locally
```bash
cd v2
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

The site runs without Supabase credentials; the UI language switch and shell work offline. Supabase clients throw a clear configuration error only when called without their required public environment values.

## Supabase
Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from a NEW Supabase project when ready. Never use a service-role/secret key in browser code. The optional `SUPABASE_SECRET_KEY` is server-only and is not used by the browser client.

## Checks
```bash
npm run typecheck
npm run lint
npm run build
```

No migration is applied and no wallet, payment, or production integration is created in Module 1.

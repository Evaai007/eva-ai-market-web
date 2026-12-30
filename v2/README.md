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


## Authentication (Module 4)
- Routes: `/login`, `/register`, `/forgot-password`, `/reset-password`, `/dashboard`.
- Email/password flows use Supabase Auth server actions and PKCE callback exchange.
- `src/proxy.ts` refreshes cookie sessions with `auth.getClaims()`.
- Protected dashboard validates signed claims on the server.
- Admin authorization is intentionally not inferred from user metadata; add a trusted server-managed role table and RLS policies in a later security-reviewed module.
- Configure Supabase Auth Site URL and redirect allow-list to include the local and intended V2 URLs before testing email confirmation/password recovery.


## Customer dashboard (Module 5)
- Protected routes: `/dashboard`, `/dashboard/profile`, `/dashboard/orders`, `/dashboard/wallet`, `/dashboard/deposits`, `/dashboard/settings`.
- Server pages validate the current Supabase user with `auth.getUser()`; unauthenticated requests redirect to `/login`.
- Profile display name is stored as non-authoritative Supabase Auth user metadata. It is never used for roles or authorization.
- Password changes use the authenticated Supabase Auth session.
- Wallet, order and deposit views intentionally show an unconnected-data state. No schema, balance, transaction, deposit, order, or payment writes are performed.
- Before enabling account activity, inspect and approve the V2 database schema and owner-scoped RLS policies. Never point this module at production data by default.


## Secure admin console (Module 6)
- Admin routes: `/admin`, `/admin/products`, `/admin/pricing`, `/admin/customers`, `/admin/orders`, `/admin/deposits`, and `/admin/reviews`.
- Access is denied by default unless the server-only `ADMIN_EMAILS` environment variable contains the exact verified Supabase Auth email. The guard calls `auth.getUser()` and requires `email_confirmed_at`; it never trusts `user_metadata`, `app_metadata`, client input, or JWT role metadata.
- Configure `ADMIN_EMAILS` as a comma-separated list in the V2 server environment only. Never prefix it with `NEXT_PUBLIC_`.
- Management screens are intentionally read-only placeholders because no isolated V2 management schema has been approved or connected. They do not query or modify any database, customer, product, order, deposit, price, or review records.
- No admin CRUD actions, deposit approvals, wallet changes, payment transactions, or production integrations are enabled in this module.
- Before activating management, create/review a separate V2 schema and owner-scoped RLS policies, then implement every sensitive server action with `requireAdmin()` and an auditable transaction design.

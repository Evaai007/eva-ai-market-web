# EVA AI MARKET

Production pay-as-you-go AI API gateway for Gemini, OpenAI, and Claude, with AWS Bedrock Claude access requests available through the storefront.

## Customer flow

1. A customer signs in and deposits credits.
2. An administrator verifies the payment.
3. The customer creates a private `eva_live_...` key.
4. Requests go through the EVA gateway and are metered against the customer's wallet.
5. Provider secrets remain server-side and are never returned to customers.

Developer documentation is available at `/api-docs`.

## Required server environment

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_EMAIL`
- `GEMINI_API_KEY` (also accepts the legacy Cloudflare binding name `GIMINI_API_KEY`)
- `OPENAI_API_KEY`
- `ANTHROPIC_API_KEY`

AWS Bedrock storefront orders can be accepted without a browser-side AWS credential. A live Bedrock relay must remain disabled until valid AWS billing, model access, region, and server-side IAM permissions are configured. Never place AWS access keys in HTML or client JavaScript.

Never commit real provider keys or the Supabase service-role key.

## Relay security controls

- EVA key and IP rate limiting
- One concurrent provider request per identity by default
- Provider-specific minimum balance reserve
- 20,000-character request cap
- Provider timeout and network-failure handling
- Restricted browser origins; server-to-server requests remain supported
- Atomic wallet deductions and idempotent request IDs in Supabase

Optional configuration:

- `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` — both are required for order, deposit, signup, and health-check notifications; all notification paths use the same configured destination.
- `EVA_REQUESTS_PER_MINUTE` — default `30`, maximum `600`
- `EVA_MAX_CONCURRENT_REQUESTS` — default `1`, maximum `20`
- `EVA_ALLOWED_ORIGINS` — comma-separated trusted browser origins

## API routes

- `POST /api/v1/gemini`
- `POST /api/v1/openai`
- `POST /api/v1/claude`

Send the customer key in `X-API-Key` or `Authorization: Bearer`.


## Wallet account store

The account store uses approved wallet balance. `purchase_store_product` locks the wallet and product row in one transaction, deducts balance, decrements stock, creates an order, and records the ledger entry atomically. Admins can update stock, process delivery, or refund an order. Delivery details are returned only through the authenticated customer orders endpoint.

Apply `supabase/migrations/20260824_account_store.sql` before enabling the store UI.


## Safe browser QA

The repository includes a read-only Cloudflare Browser Run smoke suite. It checks the homepage at 390px, 414px, 430px, and desktop widths, then verifies the catalog, login, cart, checkout, orders, and profile routes. It does not submit deposits, create purchases, alter account data, or deploy the Worker.

Set `BASE_URL` to a Cloudflare Preview URL, plus `CF_ACCOUNT_ID` and a Cloudflare Browser Run API token in `CF_API_TOKEN`, then run:

```sh
npm install
npm run test:browser
```

The test workflow is manually triggered from GitHub Actions so it cannot unexpectedly run against production.

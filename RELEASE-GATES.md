# EVA AI MARKET — Release Gates

This branch is a QA candidate. It is not a production release.

## Completed in this QA pass

- Applied the approved global brand tagline to the homepage and authentication pages.
- Reworked the homepage copy to English-first global messaging and made USD display / USDT wallet settlement explicit.
- Added desktop overrides after legacy mobile reference styles and linked the shared desktop layout across the main customer, checkout, account, auth, documentation, and admin pages.
- Expanded the English UI dictionary across catalog, product, cart, checkout, profile, deposit, and authentication flows.
- Repaired the cart item renderer and added inline HTML JavaScript parsing to static QA.
- Removed simulated purchase/deposit activity notifications from the storefront.
- Repaired the product-detail script and verified syntax for the main storefront, authentication, dashboard, admin, language, health, store, and Gemini relay scripts.
- Standardized Telegram notifications on `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`.
- Added Gemini provider-key compatibility for the existing legacy `GIMINI_API_KEY` binding.
- Added static JavaScript and local asset checks to the browser QA workflow.

## Validation status

- GitHub Actions Static QA passed on the latest QA code: JavaScript syntax, inline HTML scripts, and local asset references.
- Browser visual and read-only end-to-end QA has not run because no connected browser session or Cloudflare Preview URL is available in this workspace.

## Required before release

1. Configure `TELEGRAM_CHAT_ID` as a Cloudflare Worker secret in the target environment. The code intentionally no longer relies on a hardcoded chat destination.
2. Confirm the target Worker has the required Supabase, admin, Gemini, OpenAI, Anthropic, and Telegram bindings. Never print secret values into logs or commits.
3. Deploy this branch only to an isolated Cloudflare Preview/QA environment first.
4. Run `npm run test:static` (includes JavaScript files, inline scripts, and local HTML asset references).
5. Run `npm run test:browser` against that Preview URL at 390px, 414px, 430px, and desktop width.
6. Perform authenticated checkout/deposit/admin workflow tests only with dedicated test accounts and a non-production database. Do not create real payments, deposits, or purchases during read-only smoke QA.
7. Review the Supabase security warnings and resolve them in a separately approved database change.
8. Obtain explicit approval before production deployment or any production database change.

## Current external blockers

- The connected production Worker deployment metadata is dated 2026-10-07; the latest QA-branch code has not been deployed to it.
- Desktop and mobile styles have been corrected in source, but visual confirmation still requires a Preview browser run.
- The currently connected Worker settings do not list a `TELEGRAM_CHAT_ID` binding. Telegram notification readiness must remain unverified until the correct chat ID is configured.
- The browser QA workflow requires an explicitly supplied Preview URL and configured GitHub Actions secrets. No browser QA run is claimed by this document.

## Data safety

No Supabase records, migrations, balances, orders, deposits, product prices, or stock were changed during this QA pass.

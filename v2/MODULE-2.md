# EVA AI MARKET V2 — Module 2: Homepage UI

## Included
- Bilingual Chinese/English homepage copy with a persistent local language preference.
- Responsive header with product search, currency selector UI, language switch and account-entry links.
- Category sidebar and mobile slide-in navigation.
- Hero, service-benefit strip, searchable/filterable sample product cards, wallet entry panel and footer.
- Honest empty catalogue state and explicit “price to be announced” copy; no fabricated prices, reviews, customer counts or balances.
- Keyboard focus styling, reduced-motion support and mobile safe-area padding.

## Run and inspect
```bash
cd v2
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000. Test at 390px, 414px, 430px and desktop widths. Switch 中文/EN, search “cloud”, select each category, open/close the mobile menu, and change the display currency.

## Current boundaries
- Product cards are presentation-only sample categories, not connected to a real catalogue.
- Currency selector changes the selected display currency only; it does not perform FX conversion.
- Login/register and support links are navigation placeholders for later modules.
- Wallet panel is informational only; no wallet, payment, or balance operations exist.
- No production database, Worker, deployment, customer data or real crypto wallet was touched.

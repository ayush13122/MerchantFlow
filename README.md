# MerchantFlow

[![LIVE DASHBOARD](https://img.shields.io/badge/LIVE_DASHBOARD-OPEN-222222?style=for-the-badge&logo=vercel&logoColor=white)](https://merchant-flow-tan.vercel.app) [![OPEN APP](https://img.shields.io/badge/OPEN_APP-LAUNCH-ff4b55?style=for-the-badge&logo=vercel&logoColor=white)](https://merchant-flow-tan.vercel.app)

**Connect Intent. Drive Growth.**

MerchantFlow is an AI-assisted commerce experience that connects natural-language shopping intent with product discovery, recommendations, checkout, and merchant growth intelligence.

## Experience

- **Intent-led homepage:** AI shopping preview, capability overview, journey map, and merchant-growth signals.
- **Product discovery:** 60 sample products (10 in each of six categories) across electronics, fashion, home, beauty, sports, and travel, with search, category and price filters, sorting, product details, ratings, stock indicators, and discounts.
- **Shopping assistant:** Conversational product discovery, suggested prompts, catalogue-grounded recommendations, and optional Gemini API support.
- **Shopping cart:** Quantity controls, discount summary, and browser-persisted cart.
- **Checkout:** Address validation, Razorpay Checkout integration for configured test credentials, and a clearly labelled demo-order fallback.
- **Order history:** Browser-local order records and order confirmation.
- **Growth command centre:** Illustrative KPIs, revenue charts, customer-intent mapping, AI insight cards, growth opportunities, and cross-sell previews.

## Tech stack

- Next.js App Router and React
- CSS-based responsive design system
- Next.js Route Handlers
- Gemini API (optional)
- Razorpay Checkout (optional; test mode recommended)
- GitHub Actions for unit tests, lint, and production build
- Vercel deployment

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

```env
GEMINI_API_KEY=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Keep secrets server-side. Never commit `.env.local` or paste credentials into source files.

- `GEMINI_API_KEY` enables the hosted assistant response. The local catalogue fallback works without it.
- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` enable server-side payment order creation and signature verification. Use Razorpay Test Mode first.

After changing environment variables in Vercel, redeploy so the new values are available to the deployment.

## Commands

```bash
npm run dev
npm test
npm run lint
npm run build
npm start
```

## Project structure

```text
app/
  api/assistant/       Shopping assistant endpoint
  api/payments/        Razorpay order and signature endpoints
  assistant/           Conversational shopping assistant
  cart/                Cart
  checkout/            Address and payment flow
  discover/            Product discovery and filtering
  growth/              Merchant growth intelligence
  orders/              Order history
  order-confirmation/  Order confirmation
components/            Navigation, product cards, modal, icons
context/               Cart state and local persistence
lib/                   Product catalogue and assistant logic
tests/                 Unit tests
```

## Demo and production boundaries

The product catalogue, ratings, stock levels, revenue charts, KPI values, and customer-intent examples are illustrative demo data. The growth dashboard labels sample analytics rather than claiming live sales.

The cart and order history currently use browser local storage. Razorpay payment signatures are verified server-side, but persistent order storage, customer accounts, webhook handling, webhook idempotency, inventory reservation, rate limiting, and production monitoring should be completed before accepting live customer payments.

## Security

- Keep API secrets in Vercel environment variables or local `.env.local`.
- Never expose `RAZORPAY_KEY_SECRET` or `GEMINI_API_KEY` to client-side code.
- Use Razorpay Test Mode while validating checkout.
- Do not treat demo orders as paid orders.
- Add database-backed order records and webhook verification before production fulfilment.

## License

Project-specific license to be selected before public redistribution.

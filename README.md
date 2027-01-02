# MerchantFlow

[![OPEN APP](https://img.shields.io/badge/OPEN_APP-LAUNCH-ff4b55?style=for-the-badge&logo=vercel&logoColor=white)](https://merchant-flow-tan.vercel.app)

**Connect Intent. Drive Growth.**

MerchantFlow is an AI-assisted commerce experience that connects natural-language shopping intent with product discovery, recommendations, checkout, and merchant growth intelligence.

## Experience

- **Intent-led homepage:** AI shopping preview, capability overview, journey map, and merchant-growth signals.
- **Product discovery:** 60 sample products (10 in each of six categories) across electronics, fashion, home, beauty, sports, and travel, with search, category and price filters, sorting, product details, ratings, stock indicators, and discounts.
- **Shopping assistant:** Conversational product discovery, suggested prompts, catalogue-grounded recommendations, and optional Gemini API support.
- **Shopping cart:** Quantity controls, discount summary, and browser-persisted cart.
- **Checkout:** Customer and shipping details, detailed order summary, discount-savings breakdown, Razorpay Standard Checkout, and an optional amount-bound UPI QR flow for eligible Live Mode accounts. A clearly labelled demo-order fallback remains when payment credentials are unavailable.
- **Order history:** Browser-local order records and order confirmation.
- **Growth command centre:** Illustrative KPIs, revenue charts, customer-intent mapping, AI insight cards, growth opportunities, and cross-sell previews.
- **Customer order area:** Order confirmation and browser-local order history with payment state and delivery details.

## Tech stack

- Next.js App Router and React
- CSS-based responsive design system
- Next.js Route Handlers
- Gemini API (optional)
- Razorpay Standard Checkout (optional; test mode recommended)
- Razorpay UPI QR Codes API (optional; requires Live Mode and account feature activation)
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
MERCHANTFLOW_ENABLE_LIVE_PAYMENTS=false
```

Keep secrets server-side. Never commit `.env.local` or paste credentials into source files.

- `GEMINI_API_KEY` enables the hosted assistant response. The local catalogue fallback works without it.
- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` enable server-side payment order creation and signature verification. Use Razorpay Test Mode first.
- The order-specific UPI QR option uses Razorpay's QR Codes API, which must be activated for the merchant account and uses Live Mode for scannable merchant QR payments. If QR Codes are not enabled, use the Razorpay-hosted Standard Checkout; available methods are account-dependent.
- Live payments are disabled by default. Set `MERCHANTFLOW_ENABLE_LIVE_PAYMENTS=true` only after verified product pricing, inventory, persistent order storage and fulfilment are ready.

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

The product catalogue, ratings, stock levels, revenue charts, KPI values, discounts, and customer-intent examples are illustrative demo data. The growth dashboard labels sample analytics rather than claiming live sales.

The cart and order history currently use browser local storage. Standard Checkout payment signatures are verified server-side; the optional QR flow checks payment capture status with Razorpay. Persistent order storage, customer accounts, payment and QR webhooks, webhook idempotency, inventory reservation, coupon validation, rate limiting, and production monitoring should be completed before accepting live customer payments.

## Security

- Keep API secrets in Vercel environment variables or local `.env.local`.
- Never expose `RAZORPAY_KEY_SECRET` or `GEMINI_API_KEY` to client-side code.
- Use Razorpay Test Mode while validating checkout.
- Do not treat demo orders as paid orders.
- Add database-backed order records and webhook verification before production fulfilment.

## License

Project-specific license to be selected before public redistribution.


## Merchant UPI QR

Place your own Razorpay merchant QR image at `public/images/merchantflow-payment-qr.png` and set `NEXT_PUBLIC_MERCHANT_UPI_ID` to the matching public UPI ID. This static QR is separate from Razorpay Standard Checkout order/signature verification; use the order checkout flow for payments that must be linked to an order, or implement QR Codes API/webhook reconciliation.

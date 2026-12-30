# MerchantFlow

[![LIVE DASHBOARD](https://img.shields.io/badge/♛_LIVE_DASHBOARD-OPEN-222222?style=for-the-badge&logo=vercel&logoColor=white)](https://merchant-flow-tan.vercel.app) [![OPEN APP](https://img.shields.io/badge/OPEN_APP-LAUNCH-ff4b55?style=for-the-badge&logo=vercel&logoColor=white)](https://merchant-flow-tan.vercel.app) An AI-assisted commerce storefront for discovering products, getting shopping guidance, managing a cart, and exploring a merchant growth dashboard.

**Discover with intent. Shop with confidence. Grow with insight.**

## Product scope

- Responsive storefront with featured collections and category discovery
- Search, filtering, sorting, and product detail views
- Cart with quantity controls, savings, and persisted browser state
- Checkout form with address validation and demo payment flow
- Order confirmation and order history views
- Shopping assistant with deterministic local catalog search and optional Gemini API integration
- Merchant growth dashboard with sample conversion and revenue insights
- Razorpay-ready server route, disabled until test/live credentials are configured
- Environment validation, reusable UI components, and automated checks

## Technology

- Next.js App Router
- React
- CSS Modules and global design tokens
- Next.js Route Handlers
- Optional Gemini and Razorpay integrations

## Quick start

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment

See [.env.example](.env.example). The app works in local demo mode without third-party credentials.

- `GEMINI_API_KEY`: enables the hosted shopping assistant integration.
- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`: enable server-side Razorpay order creation and signature verification.

Never expose secret values in client components or commit `.env.local`.

## Useful commands

```bash
npm run dev       # local development
npm run lint      # ESLint
npm run test      # unit tests
npm run build     # production build
npm start         # serve production build
```

## Application map

```text
app/
  api/assistant/       Shopping assistant endpoint
  api/payments/        Payment configuration and order endpoints
  assistant/           Guided shopping assistant
  cart/                Cart
  checkout/            Checkout
  discover/            Product discovery
  orders/              Order history
  order-confirmation/  Confirmation
  growth/              Merchant analytics
components/            Reusable UI
context/               Cart and order state
lib/                   Catalog, validation, analytics, helpers
public/                Static assets
tests/                 Automated tests
```

## Demo-mode boundaries

Demo orders are stored in browser state and are not real transactions. The payment route refuses to create an order unless Razorpay credentials are configured. AI requests use a local catalog fallback when Gemini is unavailable. Replace sample catalog and analytics data with verified merchant data before production use.

## Deployment

Deploy on Vercel or any Node.js host that supports Next.js. Configure environment variables in the hosting provider. Use test payment credentials first, configure webhook verification before enabling live payments, and review the security checklist before production launch.

## Security checklist

- Keep API secrets server-side and out of Git.
- Validate checkout and assistant payloads on the server.
- Verify Razorpay signatures on the server before marking orders paid.
- Add persistent database storage, authentication, CSRF/rate-limit protections, and webhook idempotency before production.
- Do not treat browser-only demo orders as paid or fulfilment-ready.

## License

Project-specific license to be selected before public redistribution.

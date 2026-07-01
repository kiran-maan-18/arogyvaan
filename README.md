# AROGYVAN — Wellness & Naturally

A cinematic, luxury-brand Next.js 15 storefront for AROGYVAN's three Ayurvedic
tea rituals — **Slim Ritual**, **Shakti Bloom**, and **Daily Reset** — built with
React Three Fiber, GSAP, Framer Motion, and a WooCommerce + Razorpay checkout
integration layer.

## Tech stack

- **Next.js 15** (App Router) + TypeScript + Tailwind CSS v4
- **Three.js / @react-three/fiber / @react-three/drei** — the hero's floating,
  scroll-choreographed tea canisters, leaves, and steam
- **GSAP + ScrollTrigger** — scroll-driven choreography and section reveals
- **Framer Motion** — cart drawer, hover/lift interactions, mobile nav
- **Zustand** — cart state (persisted to `localStorage`)
- **react-hook-form + zod** — checkout form validation
- **WooCommerce REST API + Razorpay** — commerce backend, wired to run on
  realistic mock data until real credentials are supplied

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you have:

```bash
cp .env.example .env.local
```

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Used in metadata/OG tags/sitemap. Defaults to `https://arogyvan.com`. |
| `WC_URL` | No | Your WordPress site root, e.g. `https://shop.arogyvan.com`. Leave unset to run on local mock product data. |
| `WC_CONSUMER_KEY` / `WC_CONSUMER_SECRET` | No | WooCommerce → Settings → Advanced → REST API keys (Read/Write). |
| `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` | No | From the Razorpay dashboard. Leave unset and checkout runs in **test mode** (places a real WooCommerce order with no payment processed, so the full flow is demoable end to end). |

**Nothing crashes without credentials.** `lib/woocommerce.ts` falls back to the
curated dataset in `lib/products.ts` for content/pricing, and the checkout flow
falls back to a clearly-labeled test order when Razorpay isn't configured.

### Content model

Storytelling content (benefits, ingredients, FAQs, story copy) always lives in
`src/lib/products.ts`. Once `WC_URL`/keys are set, `lib/woocommerce.ts` merges in
live price/stock from WooCommerce by matching product `slug` — so you keep rich
content authored in code while commerce data (price, stock, orders) stays the
source of truth in WooCommerce.

### Placeholder assets

No product photography or 3D models exist yet, so:
- Tea canisters in the hero and product pages are **procedural Three.js
  geometry** (`components/three/TeaCanister.tsx`) tinted with each product's
  brand accent — no external assets required.
- Product photos are elegant CSS-gradient placeholder panels. Drop real photos
  into `public/products/<slug>/` (see the README there) and swap them into
  `ProductGallery.tsx` / `ProductCard.tsx` via `next/image` when ready.
- The loading screen's ambient sound toggle points at `public/audio/ambient.mp3`
  and no-ops silently if that file isn't present — drop a royalty-free loop in
  to enable it (see `public/audio/README.md`).

## Project structure

```
src/
  app/                  routes: home, /products, /products/[slug], /about,
                         /checkout, /order-success, API routes, sitemap/robots
  components/
    three/               R3F hero scene (canisters, leaves, steam particles)
    sections/            homepage sections (hero, choose-ritual, story, etc.)
    product/              PDP + card components
    cart/                cart drawer/state UI
    checkout/            shipping form + Razorpay flow
    layout/              header, footer, mobile nav
    seo/                 JSON-LD schema components
  lib/
    products.ts          canonical product content (mock/local source)
    woocommerce.ts        WooCommerce REST client + order builder
    razorpay.ts            Razorpay order creation + signature verification
    store/cart-store.ts   Zustand cart store
```

## Deployment on Hostinger

Next.js 15 with API routes and server components needs a **Node.js runtime**
(not static hosting). Hostinger supports this two ways:

### Option A — Hostinger Node.js App (hPanel)

1. In hPanel, go to **Advanced → Node.js** and create a new application
   (Node 20+), pointing it at this repo.
2. Set the **startup file** to run `npm run build && npm run start`, or
   configure the build command as `npm install && npm run build` and the run
   command as `npm run start` (Next listens on `process.env.PORT`, which
   Hostinger sets automatically).
3. Add the environment variables from `.env.example` in the Node.js app's
   environment variable panel.
4. Point your domain/subdomain at the Node.js app and issue an SSL cert via
   hPanel (free Let's Encrypt).

### Option B — Hostinger VPS/Cloud + PM2 + Nginx

1. SSH into the VPS, install Node 20+ and `pm2` (`npm i -g pm2`).
2. Clone the repo, `npm install`, `npm run build`.
3. Start it under PM2: `pm2 start npm --name arogyvan -- start` and
   `pm2 save` + `pm2 startup` so it survives reboots.
4. Put Nginx in front as a reverse proxy to `localhost:3000` (Next's default
   port, or whatever `$PORT` you set), and issue SSL with Certbot.
5. Set your `.env` file on the server (never commit it) with the WooCommerce
   and Razorpay credentials.

### Connecting a real store

- **WooCommerce**: install WooCommerce on a WordPress instance (can be on the
  same or a separate Hostinger hosting plan), generate REST API keys under
  *WooCommerce → Settings → Advanced → REST API*, and set `WC_URL` /
  `WC_CONSUMER_KEY` / `WC_CONSUMER_SECRET`. No code changes needed.
- **Razorpay**: create a Razorpay account, grab the Key ID/Secret from
  **Settings → API Keys**, and set `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`.
  The checkout flow automatically switches from test-order mode to live
  payments once these are present.

## Scripts

```bash
npm run dev     # local dev server
npm run build   # production build (type-checks + lints)
npm run start   # run the production build
npm run lint    # eslint
```

## Performance & SEO notes

- The R3F hero canvas is dynamically imported with `ssr: false` and a
  lightweight gradient fallback, so it never blocks first paint or adds to the
  server bundle.
- Product pages are statically generated (`generateStaticParams`) with
  `Product` + `FAQPage` JSON-LD, and the whole site emits `sitemap.xml` /
  `robots.txt` from `lib/products.ts`.
- Swap in real product photography via `next/image` (see
  `public/products/README.md`) to get automatic responsive image
  optimization once photos are available.

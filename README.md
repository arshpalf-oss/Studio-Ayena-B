# Studio Ayena — Maison de Miroirs

A production-ready e-commerce storefront for **Studio Ayena**, a fictional (but
convincingly real) London and Paris house selling decorative, antique and
bespoke mirrors: giltwood Louis XV piers, Venetian etchings, sculptural plaster,
blackened bronze, and wholly bespoke commissions designed from scratch.

Built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
self-hosted Cormorant Garamond & Jost**, plus art-directed, AI-generated
editorial photography in `public/images`. All prices are in **₹ INR** with
Indian digit grouping.

---

## What's inside

| Area | Details |
| --- | --- |
| **Home** | Cinematic parallax hero, ticker, house manifesto, four collection "houses", curated edit with live filters, spotlight piece, live bespoke preview, craft process, testimonial carousel, journal teaser, service strip |
| **Shop** | 12 seeded products · filters for house, category, silhouette, material group, price band, availability · 5 sort modes · shareable URL state · mobile filter drawer |
| **Product** | Gallery with thumbnails, mobile swipe rail and full-screen lightbox · size variants, engraving add-on, quantity · four tabs (piece / provenance / spec / care) · rating breakdown and verified reviews · JSON-LD |
| **Cart** | Persistent `localStorage` cart · animated drawer with stepper, shimmering free-delivery meter, rising highlight on added lines, upsell rail, gift note, undoable removals and toast stack |
| **Checkout** | 3-step validation (delivery → payment → confirmation) · shipping methods · installation add-on · VAT · order confirmation screen with dossier steps |
| **Bespoke Atelier** | 7-step configurator: silhouette (8), dimensions with cm sliders, frame finish (8) + patina, glass (5) + edge, mount (4) + illumination (3), inscription with script and plaque metal, review. Pointer-reactive mirror preview with sunburst rays, backlight halo, sconces and engraved plaque. Live quote, 25% deposit, adds a bespoke line to the cart |
| **Plus** | Journal index + articles, About, Contact form, Shipping, Care, Gift cards, Privacy, Terms, 404, sitemap, robots, SVG icon |

Everything is responsive from 320 px to ultrawide, keyboard navigable,
respects `prefers-reduced-motion`, and ships with proper metadata, canonical
URLs, Open Graph tags and structured data.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # run the production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

Node 20+ is required (Node 22 recommended).

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | optional | Canonical origin used for metadata, `sitemap.xml` and `robots.txt`. Defaults to `https://studioayena.com`. |

Set it in Vercel to your production domain, e.g. `https://studioayena.com`.

## Project structure

```
src/
├── app/
│   ├── page.tsx                 # home
│   ├── shop/                    # collection browser
│   ├── product/[slug]/          # PDP
│   ├── collections/[id]/        # collection houses
│   ├── atelier/                 # bespoke configurator
│   ├── checkout/                # checkout flow
│   ├── journal/…                # editorial
│   ├── about|contact|shipping|care|gift|policies/…
│   ├── layout.tsx               # fonts, shell, providers
│   ├── globals.css              # design tokens + components
│   ├── sitemap.ts, robots.ts, icon.svg, not-found.tsx
├── components/                  # header, cart drawer, product UI, home sections
├── data/                        # products, collections, journal, atelier config
└── lib/                         # cart context, formatting, utils
```

## Notes

* The checkout is intentionally a **demo** — no payment provider is called, no
  card data leaves the browser. Wire up Stripe, Shopify or similar before
  taking live orders.
* Product imagery is AI-generated for this build. Replace the files in
  `public/images/products/` with real photography when available; keep the same
  filenames and everything (including art-directed crops) keeps working.
* Prices are in INR (₹) and stored as whole rupees; `formatPrice` handles Indian grouping.

See `DEPLOYMENT.md` for a step-by-step Vercel deployment guide.

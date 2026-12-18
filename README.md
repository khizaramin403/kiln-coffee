<div align="center">

# Kiln. Coffee Roasters

**A café and coffee roaster website built on real photos that move in 3D. Order ahead, shop beans, and book a table in the real room.**

React · Framer Motion · Swiper · Tailwind CSS

![Kiln preview](public/thumbnail.png)

</div>

---

## Overview

Kiln is a portfolio concept for a specialty coffee brand. The brief was **3D everywhere, with real coffee**. Every scene is a real photograph brought to life with CSS 3D, clip paths and scroll: the hero is a real cappuccino that pours into the next section. It still works as a real café front: menu ordering, bean shop, cart, checkout and table reservations.

> Frontend only. Data lives in `src/data/`, and the cart is stored in `localStorage`. Ready to connect to a POS or e-commerce backend.

## Scenes

| Scene | Where | What it does |
|---|---|---|
| **The pour** | Home hero | A real cappuccino photo: the cup lifts off its saucer, tips, and its stream floods the screen into the next section's colour |
| **Roaster drop** | Home "The craft" | A real roaster dropping a batch, scrubbed in scale and angle by scroll, with heat shimmer |
| **Menu stage** | Home, Menu | Real photos per category in a 3D stack: switching flips the next drink forward, and it tilts with the cursor |
| **Farm coverflow** | Home, Story | Swiper 3D coverflow of the six farms we buy from (real photos, altitude, process), synced with the origin buttons |
| **The bag** | Product page, "The bag" tab | A real blank kraft pouch with each coffee's label printed into the paper (it follows the creases). Tilts with the cursor |
| **Room booking** | Reserve | A real photo of the room with a pin on every table, showing live availability. Click one to book it; swipe to look around on phones |
| **Turning latte** | Home CTA, 404 | The real cappuccino, with only its latte art slowly turning |

## Features

- **Menu:** category tabs, search, item modal with size, milk and extras, live price, quantity
- **Shop:** real bean photography on every product, roast filter, sort, product pages with grind, bag size, one-time or subscription (save 10%)
- **Cart drawer, then checkout:** pickup or delivery, validated form, order confirmation
- **Reserve:** café, date, time, guests, a table picked in the room photo, booking code
- **Story:** roasting process and the farm coverflow. **Visit:** locations, contact form, FAQ
- Smooth scroll, split-text reveals, velocity marquee, tilt cards, magnetic buttons, page transitions
- Fully responsive with a mobile drawer menu

## Quality pass

- Real product photography (Unsplash, checked for visible third-party logos) with responsive `srcset`, lazy loading and a skeleton fade-in
- `prefers-reduced-motion` turns off smooth scroll, the pour animation and the turning latte
- No 3D library: no WebGL to fail. Vendor code split into cached `react` and `motion` chunks
- Open Graph and Twitter card tags, mobile layouts checked at 375px for horizontal overflow

## Tech stack

| Layer | Tools |
|---|---|
| Framework | React 19, Vite 8, React Router 7 |
| Motion | Framer Motion, Lenis |
| Styling | Tailwind CSS v4 (espresso, cream and caramel theme) |
| Fonts and icons | Instrument Serif, Manrope, Lucide |

## Pages

`/` · `/menu` · `/shop` · `/shop/:id` · `/reserve` · `/story` · `/visit` · `/checkout` · `404` · `/showcase` (thumbnail layout)

## Run

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```

Deploys to Vercel or Netlify as-is (SPA rewrites included).

## Scope and next steps

**Done:** complete responsive frontend with real-photo 3D scenes, ordering, shop, cart, checkout UI and reservations.
**If a client needs it:** payments (Stripe), POS or Shopify integration, real booking backend, loyalty accounts, CMS for the menu.

---

<div align="center">

Designed and developed by **Khizar Amin**, portfolio project. Kiln is a fictional brand. Photos from Unsplash.

</div>

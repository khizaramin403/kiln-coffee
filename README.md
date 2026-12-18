<div align="center">

# Kiln. Coffee Roasters

**A full-3D café and coffee roaster website. Order ahead, shop beans, and book a table in a 3D room.**

React · Three.js · Framer Motion · Tailwind CSS

![Kiln preview](public/thumbnail.png)

</div>

---

## Overview

Kiln is a portfolio concept for a specialty coffee brand. The brief was **3D everywhere, with real coffee**. The hero is a real cappuccino that pours into the next section, and the rest of the site uses interactive Three.js scenes built in code. It still works as a real café front: menu ordering, bean shop, cart, checkout and table reservations.

> Frontend only. Data lives in `src/data/`, and the cart is stored in `localStorage`. Ready to connect to a POS or e-commerce backend.

## 3D scenes

| Scene | Where | What it does |
|---|---|---|
| **The pour** | Home hero | A real cappuccino photo: the cup lifts off its saucer, tips, and its stream floods the screen into the next section's colour |
| **Bean rain** | Home "The craft" | Falling instanced beans that move away from the cursor |
| **Menu switcher** | Home, Menu | Morphs between a hot cup, iced coffee (glass, layers, ice), matcha glass and a croissant, by category |
| **Farm coverflow** | Home, Story | Swiper 3D coverflow of the six farms we buy from (real photos, altitude, process), synced with the origin buttons |
| **3D coffee bag** | Product page, "3D bag" tab | Bag with a printed label generated per product. Drag to rotate |
| **3D floor plan** | Reserve | The café in 3D. Tables show live availability and you click one to book it |

## Features

- **Menu:** category tabs, search, item modal with size, milk and extras, live price, quantity
- **Shop:** real bean photography on every product, roast filter, sort, product pages with grind, bag size, one-time or subscription (save 10%)
- **Cart drawer, then checkout:** pickup or delivery, validated form, order confirmation
- **Reserve:** café, date, time, guests, a table picked on the 3D plan, booking code
- **Story:** roasting process and the farm coverflow. **Visit:** locations, contact form, FAQ
- Smooth scroll, split-text reveals, velocity marquee, tilt cards, magnetic buttons, page transitions
- Fully responsive with a mobile drawer menu and lighter 3D on phones

## Quality pass

- Real product photography (Unsplash, checked for visible third-party logos) with responsive `srcset`, lazy loading and a skeleton fade-in
- Every 3D canvas sits in an error boundary: if WebGL or a texture fails, the page falls back to photos instead of going blank
- `prefers-reduced-motion` turns off smooth scroll and renders 3D on demand instead of every frame
- Vendor code split into cached `react`, `motion` and `three` chunks (entry bundle ~25 kB)
- Open Graph and Twitter card tags, mobile layouts checked at 375px for horizontal overflow

## Tech stack

| Layer | Tools |
|---|---|
| Framework | React 19, Vite 8, React Router 7 |
| 3D | Three.js, @react-three/fiber, @react-three/drei, custom GLSL |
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

**Done:** complete responsive frontend with 3D, ordering, shop, cart, checkout UI and reservations.
**If a client needs it:** payments (Stripe), POS or Shopify integration, real booking backend, loyalty accounts, CMS for the menu.

---

<div align="center">

Designed and developed by **Khizar Amin**, portfolio project. Kiln is a fictional brand. Photos from Unsplash.

</div>

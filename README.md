# JASKIRAT DAIRY — Official Website

A lightweight, SEO-friendly, scroll-driven website for **JASKIRAT DAIRY** (Bahadarpur, Gurdaspur Road, Batala, Punjab, India – 143505), built with **Astro**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, and **Lucide Icons**, ready for deployment on **Cloudflare Pages** or **Cloudflare Workers (Static Assets)** on the free tier.

## Tech Stack
- **Framework:** Astro 5 (static output)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 + self-hosted Fraunces & Plus Jakarta Sans fonts
- **Animations:** GSAP + ScrollTrigger (with `prefers-reduced-motion` support and cleanup) + native `IntersectionObserver`
- **Icons:** Lucide (`lucide-astro`)
- **Hosting Target:** Cloudflare Free Tier (`dist/` static bundle)

## Key Sections & Features
1. **Sticky Adaptive Header:** Transparent over the hero, transitioning smoothly to a warm cream bar on scroll, with active section highlighting and a mobile drawer.
2. **Scroll-Driven Parallax Hero:** Layered pasture photography, text, floating badges (`Established 2018`, `Udyam Registered`, `Fresh Dairy Products`), and botanical accents animated via GSAP ScrollTrigger.
3. **Editorial About Us:** Business and owner story (*Jaskirat Singh*), representative Indian dairy cattle imagery, and 2018 establishment timeline.
4. **Interactive Products Scroll-Carousel:** Drag-to-scroll (desktop), touch-friendly snap scrolling (mobile), arrow navigation, progress indicator, and URL-encoded **Enquire on WhatsApp** buttons across all 8 products (`Fresh Cow Milk`, `Fresh Buffalo Milk`, `Cream`, `Butter`, `Cheese`, `Curd (Dahi)`, `Ghee`, `Khoya`). No fixed prices are displayed; weekly pricing is directed to WhatsApp.
5. **Scroll-Triggered Animal Welfare Timeline:** Seven daily farm management checkpoints with vertical progress line, scroll-activated sticky photo stage on desktop, and expanding vertical timeline on mobile.
6. **Circular Sustainability Animation:** Progressive SVG & GSAP scroll animation connecting `Cow and Buffalo Waste` → `Biogas Production` → `Natural Fertiliser` → `Improving Agricultural Soil Fertility`.
7. **Milk Production & Supply:** Factual overview of milk supply to Amul milk processing facilities, local customers, and residents of surrounding villages.
8. **Live Price & WhatsApp Enquiry Module:** Topic pills and editable WhatsApp message composer linked directly to `+91 9780650443`.
9. **Contact, Provisional Google Maps & Footer:** Click-to-call, email, WhatsApp, Google Maps integration, and Udyam registration details (`UDYAM-PB-08-0057452`).

## Central Configuration
- `src/data/site.ts` — Business details, contact info, WhatsApp URL helpers, weekly pricing notice, and navigation links.
- `src/data/dairy.ts` — All 8 products, 7 animal welfare checkpoints, 4 sustainability stages, 3 supply channels, and representative image imports.
- `src/assets/images/IMAGE_CREDITS.txt` — Commercial license attribution record for representative Wikimedia Commons photographs.

## Environment Variables
Copy `.env.example` to `.env` if you want to customize the canonical URL or set the owner's exact Google Maps place link:

```bash
PUBLIC_SITE_URL=https://jaskiratdairy.pages.dev
PUBLIC_GOOGLE_MAPS_URL=
```

## Commands
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deploying to Cloudflare (Free Tier)

### Option A: Cloudflare Pages (Git Integration)
1. Push this project to GitHub/GitLab.
2. In the Cloudflare Dashboard, create a **Pages** project and connect your repository.
3. Set:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`

### Option B: Cloudflare Workers Static Assets (`wrangler.jsonc` included)
```bash
npm run build
npx wrangler deploy
```


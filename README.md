# Wayfound – Travel landing page

Vite + React + TypeScript. One component per section, plain CSS in `src/index.css`.

## Run locally
```bash
npm install
npm run dev
```

## Deploy on Vercel
1. Push this folder to a GitHub repo (or drag the folder into vercel.com/new).
2. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
3. `vercel.json` already contains the SPA rewrite.

## Structure
- `src/pages/Index.tsx` – page that assembles all sections
- `src/components/` – Hero, Navbar, Steps, OfferBanner, TopDestinations, About, Categories, Marquee, Guides, Testimonials, Tours, Blog, Instagram, Footer, Cursor, BackToTop
- `src/data/content.ts` – text and image lists for each section
- `src/hooks/` – scroll reveal / counters / parallax, theme toggle
- `src/assets/` – all images (import them from `@/assets`)

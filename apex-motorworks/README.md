# Apex Motorworks & Protection — Auto Detail, PPF & Ceramic Studio Demo

Modern single-page demonstration website for a luxury automotive paint protection film (PPF), paint correction, and ceramic coating studio. Built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Key Features

- **Full-Bleed Architectural Hero**: High-priority WebP studio photography with staggered kinetic typography and a borderless single-line navigation header (`Space Grotesk` + `Inter` with `tabular-nums`).
- **Interactive SVG Coverage Map (`#coverage`)**: Switch between **Sports car / Sedan** and **SUV / Truck** blueprints, toggle **Optical Gloss** vs. **Satin Stealth**, and click or hover any of the 10 individual panels for wear notes and one-click tier upgrades.
- **Pixel-Locked Before & After Slider + Zoomable Portfolio (`#transformations`)**: Exact-frame comparison sliders (`Full exterior` and `Carbon cockpit`) paired with a filterable multi-vehicle portfolio featuring a fullscreen **`1x` / `2x` / `3x` zoom & drag-pan inspection lightbox**.
- **PPF vs. Ceramic vs. Correction Guide & FAQs (`#guide`)**: Plain-English comparison table and interactive buyer FAQ accordion.
- **Live Package & Price Estimator (`#estimator`)**: Scales transparent price ranges, bay days, and warranty terms by vehicle class, PPF tier, Satin Stealth conversion, paint correction stage, and add-ons — carrying the configured build straight into the quote form.
- **Two-Path Quote & Quick Booking (`#quote`)**: Separate paths for **Custom PPF & ceramic quotes** (with optional scratch/paint photo upload) and **Quick wash & interior bookings** (fixed-price drop-off scheduling), plus a **1-click "Preview sample intake"** button to demo the automated SMS confirmation and structured installer CRM ticket without filling out the form.
- **Local Trust & SEO**: Medford studio credentials, offline-ready vector location map, and `AutoRepair` JSON-LD structured data in `index.html`.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Deploy

```bash
npm run typecheck
npm run build
npm run preview
```

Deploy the project directly to **Vercel**, **Netlify**, or **Cloudflare Pages** (build command: `npm run build`, output directory: `dist`).

## Quick Rebranding for Any Shop

Update almost all business details in one file — `src/data/studioData.ts`:

- `STUDIO_INFO` — Shop name, wordmark, city, address, phone number, email, hours, and Google rating/review count.
- `COVERAGE_TIERS` & `ESTIMATOR_*` — Starting prices, bay turnaround times, and vehicle-size multipliers.
- `PORTFOLIO_BUILDS` & `CLIENT_REVIEWS` — Swap in local builds and verified reviews (add `.webp` photos to `public/images/`).
- `index.html` — Update `<title>`, meta description, and the JSON-LD `AutoRepair` schema block.
- `src/components/ReviewsAndProcess.tsx` — Update the street labels in the architectural location map SVG if relocating to another city.

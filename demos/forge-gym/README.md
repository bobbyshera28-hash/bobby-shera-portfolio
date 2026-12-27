# Forge Gym — Scroll-Driven 3D Gym Fly-Through

A single-file, zero-build concept landing page for **Forge Gym** (`index.html`). Scrolling drives a 6-second cinematic camera fly-through from the main aisle into the strength rack and up to an overhead floor cutaway, choreographed with perspective signs, solid obsidian-burgundy cards, pricing plans, overview slides, and accessible booking flows.

> **Concept design · Demo** — Brand name, address (`42 Mercer Street, Downtown Studio`), email (`hello@forgegym.example`), and membership pricing (`$49 / $79 / $129`) are fictional portfolio placeholders. Form submissions and member sign-in run in client-side demo mode.

## Tech Stack & Engineering Highlights

- **Zero build step**: One standalone `index.html` using vanilla HTML, CSS, and JavaScript.
- **Frame-exact video scrubbing**:
  - Dedicated Blob Web Worker demuxes H.264 MP4 with `mp4box.js` and decodes frames once via the **WebCodecs `VideoDecoder` API** (`avcC` description extracted from `stsd`).
  - Hardware-to-software decode fallback and adaptive **WebP / JPEG** frame caching with an LRU `ImageBitmap` cap (`20` on low-memory/mobile, `36` on desktop).
  - Automatic muted HTML5 **`<video>` fallback** with a seek-guard timeout for browsers without WebCodecs or when the CDN worker fails.
- **Battery-friendly rendering**:
  - **Idle-pausing `requestAnimationFrame` loop** — completely halts when scroll smoothing and slide transitions settle.
  - Native **`1280×720`** canvas backing resolution matching decoded video frames with identical CSS color grading on `#plate`, `#film`, and `#filmVideo` (zero flash on first frame).
- **Responsive & Accessible**:
  - `clamp()`-based typography so short laptops (`1280×600`) and landscape phones (`844×390`) stay readable.
  - Horizontal **scroll-snap membership carousel** on narrow screens (`≤ 680px`) and an accessible mobile drawer menu.
  - Landmark order (`<header>` before `<main>`, skip link, `<footer>`), `:focus-visible` rings, `aria-expanded` / `aria-controls`, `role="tab"` / `aria-selected` keyboard navigation, `inert` background isolation on open modals, safe DOM rendering (`textContent`), and full `prefers-reduced-motion` support.

## Local Preview

Serve over HTTP (required for Web Workers / CORS video decoding):

```bash
npx serve .
```

Or deploy directly by pushing `index.html` to **GitHub Pages**, **Netlify**, or **Vercel**.

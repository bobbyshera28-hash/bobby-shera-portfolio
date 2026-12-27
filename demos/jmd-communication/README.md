# JMD Communication website

A single-page, mobile-first site for JMD Communication, Faridabad. Plain HTML, CSS and JavaScript. No build step, no backend.

```
index.html          the page
css/style.css       all styling (colors are tokens at the top)
js/config.js        phone, address, hours, links: edit this first
js/app.js           estimator, slider, carousel, form, WhatsApp pill
data/pricing.json   repair prices (SAMPLE DATA, replace with real prices)
assets/             placeholder before/after images, favicon, social image
sitemap.xml, robots.txt, vercel.json
```

## Run it on your computer

The estimator loads `data/pricing.json`, so open the site through a small local server instead of double-clicking `index.html`:

```
npx serve .
```

Then open the address it prints (usually http://localhost:3000).

## Before going live: replace these

1. `js/config.js`: `[SHOP ADDRESS]`, `[OPENING HOURS]`, `[GOOGLE MAPS LINK]`, `[INSTAGRAM LINK]`, the map embed address, and the opening hours that drive the "Technicians online" pill.
2. `data/pricing.json`: every price is made-up sample data. Each range is `[min, max]` in rupees. To add a model, copy an existing model block and change the name and prices.
3. `index.html`: search for `YOUR-DOMAIN.com` and replace it with your real domain (canonical link, social tags, structured data). In the two `<script type="application/ld+json">` blocks, replace the address, hours, map position and the `sameAs` links.
4. `sitemap.xml` and `robots.txt`: replace `YOUR-DOMAIN.com`.
5. `assets/ba-*.svg`: swap in real before/after photos (keep the same file names, or edit the `<img>` tags in the "Work" section).
6. The five reviews are placeholders. Replace them with real Google reviews, or delete the section.
7. Check the claims with the shop owner: "same-day", doorstep pickup, and which services are offered.

## Deploy on Vercel

Push the folder to GitHub, import the repository in Vercel, and keep the defaults (Framework: Other, no build command, output directory is the root). Or run `npx vercel` inside the folder.

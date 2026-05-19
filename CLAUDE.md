# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running locally

No build step. Serve the root directory with any static server:

```bash
python3 -m http.server 8080
# or
npx serve .
```

Then open `http://localhost:8080`.

## Architecture

Single-page lead-generation site. All content lives in `index.html`. No framework, no bundler, no dependencies beyond two Google Fonts.

- `index.html` — full page markup, JSON-LD schema, Open Graph meta
- `css/styles.css` — all styles; design tokens in `:root` at the top
- `js/main.js` — one IIFE; five independent behaviors: header scroll state, mobile nav drawer, scroll reveals, review carousel, contact form

The contact form uses `data-netlify="true"` for zero-config Netlify Forms. If deploying elsewhere, swap `action="#"` with a Formspree endpoint and remove the `data-netlify` attribute and hidden `form-name` input.

## Design system

The palette is OKLCH throughout — no hex fallbacks by design (targets 2026 deployments, Chrome 111+/Firefox 113+/Safari 15.4+). All tokens are CSS custom properties in `:root`:

- `--clay-*` — terra cotta scale (the committed anchor color; used on hero bg, primary CTAs, section breaks)
- `--parchment*` — warm off-white backgrounds; never pure white
- `--ink*` — warm charcoal text; never pure black
- `--font-serif` → Source Serif 4 (headlines only, ≥1.5rem)
- `--font-sans` → Source Sans 3 (body, labels, forms, CTAs)

**Critical rules from DESIGN.md:**
- Terra cotta is the dominant color (30–60% of surface), not an accent
- No navy/blue/orange contractor palette
- No gradient text (`background-clip: text`)
- No decorative shadows; shadows only appear on hover/focus states
- Only animate `opacity` and `transform`; never layout properties
- All scroll reveals respect `prefers-reduced-motion`

## Before launch: open client items

All items are marked `[CLIENT TO PROVIDE]` or `[CLIENT TO CONFIRM]` in the HTML:

1. **Domain** — replace all `https://www.paintingondemandservices.com/` instances in `index.html`, `sitemap.xml`, and `robots.txt`
2. **Google Reviews** — 5 carousel placeholders need real review text; also update the `review` array in the JSON-LD schema in `<head>`
3. **Gallery photos** — 6 `gallery-placeholder` divs need real `<img>` elements (800×600px min, JPG ~80%, `loading="lazy"`, descriptive `alt` text)
4. **OG image** — uncomment the `og:image` meta tag and supply a 1200×630px photo
5. **Service area neighborhoods** — confirm or remove the `[CLIENT TO CONFIRM]` neighborhoods in the `#area` section

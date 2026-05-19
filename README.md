# Painting on Demand Services LLC — Website

Single-page lead-generation site for Painting on Demand Services LLC,
a Cincinnati residential painting company.

## Running locally

No build step required. Open `index.html` directly in a browser, or
serve it with any local HTTP server:

```bash
# Python 3
python3 -m http.server 8080

# Node (if npx available)
npx serve .
```

Then open `http://localhost:8080`.

---

## Before launch: required client actions

These items are marked `[CLIENT TO PROVIDE]` or `[CLIENT TO CONFIRM]`
in the HTML. The site should not go live until each is resolved.

### 1. Real domain / canonical URL

Update every placeholder `https://www.paintingondemandservices.com/`
with the actual domain. It appears in:

- `<link rel="canonical">` — `index.html` line ~20
- Open Graph `og:url` — `index.html` line ~24
- `sitemap.xml` — the `<loc>` value
- `robots.txt` — the `Sitemap:` line
- JSON-LD schema — `url` field

### 2. Google Reviews text (required before publishing reviews section)

The review carousel has 5 structural placeholders. Replace each
`[CLIENT TO PROVIDE: ...]` block with the exact text from your
Google Business Profile reviews. Do not paraphrase or fabricate.

After adding review text, also update the JSON-LD schema
`review` array at the bottom of `<head>` in `index.html`.

### 3. Photos (required before publishing gallery)

The gallery section is scaffolded with 6 labeled placeholders.
Provide real before/after photos from completed jobs:

| Slot | Photo needed |
|---|---|
| 1 | Interior painting — living room |
| 2 | Interior painting — bedroom |
| 3 | Cabinet refinishing — before |
| 4 | Cabinet refinishing — after |
| 5 | Drywall repair — patched and painted |
| 6 | Exterior wood staining — gazebo |

Replace `gallery-placeholder` divs with `<img>` elements. Add
descriptive `alt` text: e.g., `alt="Interior wall painting after
completion, living room in Pleasant Ridge Cincinnati condo"`.

Recommended sizes: 800×600px minimum, JPG at ~80% quality.
Use `loading="lazy"` on all gallery images.

### 4. Service area neighborhoods

Neighborhoods tagged `confirm` in the HTML are near the business
address but unconfirmed. Review the list and remove any you
don't actually serve. Confirmed neighborhoods (from reviews and
business address):

- Pleasant Ridge
- Norwood
- Hyde Park
- Oakley

### 5. Open Graph image

Uncomment the `og:image` meta tag and provide a 1200×630px photo
(a strong interior shot or branded card). This controls how the
link looks when shared on Facebook, iMessage, etc.

### 6. Business hours verification

Confirm that 6 AM – 6 PM, 7 days a week reflects actual phone
availability, not just job hours. This appears in:

- Hero trust line
- Contact section
- Footer
- JSON-LD schema `openingHoursSpecification`

---

## Contact form setup

The form uses `data-netlify="true"` for zero-config form handling
on Netlify. Submissions appear in your Netlify dashboard under
**Forms**.

### If deploying to Netlify

No backend needed. Deploy and the form works automatically.
Set up an email notification in Netlify dashboard under
Settings > Forms > Notifications.

### If deploying elsewhere (Cloudflare Pages, GitHub Pages, etc.)

1. Sign up at [Formspree](https://formspree.io) (free tier: 50 submissions/month)
2. Create a form and copy your endpoint URL
3. In `index.html`, find the `<form>` tag and update:
   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```
4. Remove `data-netlify="true"` and the hidden `form-name` input

---

## Deployment

### Netlify (recommended)

1. Push this folder to a GitHub repo
2. Connect the repo to Netlify
3. Deploy settings: publish directory = `/` (root), no build command
4. Add a custom domain in Netlify settings

### Cloudflare Pages

Same as Netlify — connect GitHub repo, publish directory = root,
no build command.

### GitHub Pages

Enable Pages in repo settings, serve from `main` branch root.
Note: GitHub Pages doesn't handle Netlify Forms. Use Formspree instead.

---

## SEO checklist

- [x] Unique `<title>` targeting "Residential Painter in Cincinnati, OH"
- [x] Meta description with phone number and key services
- [x] Single `<h1>` on page
- [x] Section `<h2>` headings with service + city keywords
- [x] `LocalBusiness` JSON-LD schema with NAP, hours, services, ratings
- [x] `Review` schema structure (populate with real review text)
- [x] `sitemap.xml` and `robots.txt`
- [x] `<link rel="canonical">`
- [x] Open Graph and Twitter Card meta
- [x] All images require `alt` text (gallery placeholders marked)
- [x] Mobile-first responsive layout
- [x] `font-display: swap` on Google Fonts
- [ ] Real domain in canonical / sitemap (client action)
- [ ] Real review text in schema (client action)
- [ ] OG image (client action)

---

## Design system

See `PRODUCT.md` and `DESIGN.md` at the project root for the
full design context, color tokens, typography direction, and
do's/don'ts. Run `/impeccable document` after building out the
real gallery to capture final tokens.

Colors use OKLCH. All modern browsers support this (Chrome 111+,
Firefox 113+, Safari 15.4+). No fallback hex values are provided
by design; the site targets 2026 deployments.

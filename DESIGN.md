<!-- SEED: re-run /impeccable document once there's code to capture the actual tokens and components. -->

---
name: Painting on Demand Services
description: Lead-generation site for Cincinnati's most-reviewed residential painter
---

# Design System: Painting on Demand Services

## 1. Overview

**Creative North Star: "Dried Paint and Plain Talk"**

This design system lives at the intersection of three references: Almanac's warm editorial humanity, Basecamp's plain-spoken directness, and a well-worn neighborhood hardware store's local authority. The result is a site that looks like it was made by someone who knows what they're doing, not by a marketing team that manages people who do things.

The dominant anchor color — terra cotta, dried clay, the warm reddish-brown of a brushstroke on brown paper — carries 30 to 60 percent of the surface. It is not a paint company cliché; it is the color of the actual material, the trade itself. Serif headlines give weight and local character. A humanist sans body keeps everything readable and approachable. Scroll reveals reward attention without demanding admiration.

The system explicitly rejects corporate-enterprise sterility (impersonal stock imagery, clean-room spacing, trust-badge padding) and the generic Wix-painter template (blue gradients, clip-art checkmarks, "Quality You Can Count On" copy). If it could work for a national franchise, it's wrong here. Every element should read as a specific person running a specific local business.

**Key Characteristics:**
- Terra cotta anchor carries the visual weight; warm off-white grounds the neutrals
- Serif display headlines for character; humanist sans body for readability
- Flat by default; shadows appear only on interactive state changes
- Responsive motion: scroll reveals and state transitions, no choreography
- Plain language, no superlatives, every claim traceable to a real review

## 2. Colors

**The Committed Rule.** One warm terra cotta / clay anchor carries 30–60% of the surface. Every other color serves it. The palette earns its warmth from the anchor hue, not from decorative accent scattering.

### Primary
- **Terra Cotta / Kiln Clay** `[to be resolved during implementation]`: The anchor. Used on hero backgrounds, primary CTAs, section dividers, and active states. The hue family is reddish-orange-brown, warm clay, dried pigment — approximately the range of oklch(55–62%, 0.12–0.16, 42–52). Do not drift toward orange (too consumer-bright) or toward brown (too dull). The character is the color of a brushstroke drying on brown Kraft paper.

### Neutral
- **Warm Parchment / Off-White** `[to be resolved during implementation]`: The primary background. Tinted toward the terra cotta hue at very low chroma (0.005–0.01). Never pure white (#fff). The surface should feel like good paper, not a screen.
- **Deep Warm Charcoal** `[to be resolved during implementation]`: Body text and primary type. Tinted toward the anchor hue. Never pure black (#000).
- **Mid Warm Gray** `[to be resolved during implementation]`: Secondary text, captions, review metadata, form labels.
- **Hairline Warm** `[to be resolved during implementation]`: Borders, dividers, form field strokes. Barely visible against parchment.

### Named Rules
**The No-Contractor-Blue Rule.** The contractor default (navy, royal blue, safety orange) is prohibited. If a blue is needed for a link state or informational element, it should be desaturated, warm-shifted, and quiet. The palette earns trust through warmth and specificity, not convention.

**The Committed Rule.** Terra cotta is not an accent; it IS the site. Using it sparingly would be a failure of commitment. Hero backgrounds, primary CTAs, section breaks, hover states: the anchor color earns its keep.

## 3. Typography

**Display Font:** `[serif to be chosen at implementation — direction: warm, readable, grounded. Not decorative. Source Serif 4 or Lora are appropriate starting points.]`
**Body Font:** `[humanist sans to be chosen at implementation — direction: approachable, highly legible, not corporate-geometric. Source Sans 3 or Lato pair well with the above.]`

**Character:** The serif gives headlines local character and settled authority — the kind of type you'd find on a neighborhood shop sign or a good local newspaper. The humanist sans keeps the body copy warm and readable without drawing attention to itself. Neither font should be surprising. Surprise in this system comes from the color and the copy, not the typeface.

### Hierarchy
- **Display** (serif, heavy weight, clamp ~2.8rem–4.5rem, line-height ~1.1): Hero headline only. "Residential Painting in Cincinnati, OH." One or two lines maximum. No all-caps.
- **Headline** (serif, semibold, ~1.8rem–2.4rem, line-height ~1.2): Section titles. "Why customers call Taylor's team." Carries warmth into structural navigation.
- **Title** (sans, medium/semibold, ~1.1rem–1.3rem, line-height ~1.3): Service card heads, review attribution, contact form heading. Transitions from expressive to functional.
- **Body** (sans, regular, ~1rem–1.0625rem, line-height ~1.65, max 68ch): All descriptive text. Wide line height for readability. Hard cap at 68ch — never let lines stretch across a full desktop column.
- **Label** (sans, medium, ~0.8125rem–0.875rem, letter-spacing +0.04em, uppercase): CTAs, form labels, availability badge ("7 days a week"), navigation items. Uppercase labels signal action; use deliberately.

### Named Rules
**The One-Serif Rule.** The serif is for display and headline only. Body, labels, CTAs, and form elements use the sans. Mixing serif into body copy or using it at small sizes loses its character without gaining readability.

## 4. Elevation

The system is flat by default. No decorative drop shadows on cards or section containers. Depth is conveyed through background-color transitions between sections (parchment to terra cotta to parchment), not through stacking shadows. Shadows appear only as a response to state: a hover on a primary button or a card lifts with a soft, warm shadow to confirm interactivity. Form inputs may use a very subtle inset shadow to distinguish the field surface from the page.

**The Flat-By-Default Rule.** If the surface is at rest, it is flat. The moment a shadow appears, it means something: hover, focus, or elevation change. Decorative shadows are prohibited.

## 5. Components

*No components exist yet. This section will be populated by `/impeccable document` once the first build pass is complete.*

## 6. Do's and Don'ts

### Do:
- **Do** use terra cotta for every primary CTA — button background, hover state, active link — so it reads as the site's action color throughout.
- **Do** tint every neutral toward the anchor hue (chroma 0.005–0.01 in OKLCH). Warm off-white backgrounds, not pure white. Warm charcoal text, not pure black.
- **Do** write every claim in specific, traceable language: "5.0 stars across 11 Google reviews" not "highly rated." "Taylor fixes what he finds, even if it wasn't in scope" not "goes above and beyond."
- **Do** put the phone number (`tel:(513) 486-8663`) in the sticky mobile bar, the hero, and the contact section. It is the primary conversion element.
- **Do** use the serif only at display and headline scale (≥1.5rem). Below that, the sans takes over.
- **Do** respect `prefers-reduced-motion`. All scroll reveals and transitions fall back to immediate state changes with zero duration.
- **Do** meet WCAG 2.1 AA contrast: 4.5:1 for body text, 3:1 for large text and interactive elements. Terra cotta on parchment will likely require careful lightness calibration to pass — verify with real values.

### Don't:
- **Don't** use navy, royal blue, or safety orange. The contractor-default palette is the exact thing this site exists to avoid.
- **Don't** import stock photography showing anonymous workers, anonymous hands on rollers, or generic suburban exteriors. Real photos from Taylor's actual jobs, or clearly labeled `[CLIENT TO PROVIDE]` placeholders. No clip art, no Adobe Stock construction workers.
- **Don't** write copy that could describe any painter in any city: "Quality You Can Count On," "Serving the Tri-State Area," "Licensed and Insured" (unverified). Every claim must be specific and confirmed.
- **Don't** build an empty gallery section. If photos are not available at launch, the gallery section is scaffolded with explicit `[CLIENT TO PROVIDE: before/after interior, cabinet refinishing, drywall repair, gazebo staining]` placeholders and a clear note that the section is held until real photos arrive.
- **Don't** let the design feel like it was built by a corporation or a Wix template: no clean-room sterility, no gradient-behind-text hero, no shield/checkmark trust badges, no six-column grid of identical service icons.
- **Don't** use `border-left` as a colored accent stripe on cards or callouts. Use full background tints, leading numbers, or nothing.
- **Don't** use gradient text (`background-clip: text`). Headlines use a solid, warm charcoal or the terra cotta anchor. Never a gradient.
- **Don't** animate layout properties (height, width, margin, padding). Animate opacity and transform only.

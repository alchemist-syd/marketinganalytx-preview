---
name: Marketing Analytx
description: Full Expression for Your Science. A burgundy, teal and gold lab-notebook system for science-literate marketing.
colors:
  burgundy-ink: "#3A1020"
  burgundy-deep: "#5c1830"
  burgundy: "#7E2040"
  burgundy-bright: "#a83050"
  burgundy-rose: "#c45872"
  burgundy-blush: "#e8b0be"
  burgundy-mist: "#faf0f3"
  teal-deep: "#166872"
  teal: "#249eae"
  teal-light: "#50b5c2"
  gold: "#c9941e"
  gold-deep: "#b5850f"
  graphite: "#2d2a2b"
  graphite-soft: "#454142"
  graphite-muted: "#5e5a5b"
  paper: "#f8f6f7"
  paper-rule: "#dedadb"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Gotham, Montserrat, system-ui, sans-serif"
    fontSize: "clamp(36px, 5vw, 56px)"
    fontWeight: 500
    lineHeight: 1.14
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Gotham, Montserrat, system-ui, sans-serif"
    fontSize: "clamp(30px, 4vw, 36px)"
    fontWeight: 500
    lineHeight: 1.22
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Gotham, Montserrat, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "28px"
  body:
    fontFamily: "Gotham, Montserrat, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "26px"
  label:
    fontFamily: "SF Mono, Fira Code, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "16px"
    letterSpacing: "0.08em"
  script:
    fontFamily: "Amsterdam, Yellowtail, cursive"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
spacing:
  gutter: "clamp(16px, 4vw, 48px)"
  section: "clamp(48px, 8vw, 96px)"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.burgundy-deep}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.burgundy}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "42px"
  button-inverse:
    backgroundColor: "{colors.white}"
    textColor: "{colors.burgundy-ink}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "42px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.graphite-soft}"
    rounded: "{rounded.md}"
    padding: "40px"
  card-feature:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "40px"
  capsule:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.graphite-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "52px"
    padding: "0 28px"
  tag-badge:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  accordion-open:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.md}"
---

# Design System: Marketing Analytx

## Overview

**Creative North Star: "The Lab Notebook"**

A rigorous record with one handwritten voice. The system borrows from instrument documentation: mono spec labels, numbered indexes (`01 / SPEC`), registration crosses, 28px grid paper, hairline rules. Against that precision sits a deep burgundy field and a single script flourish (Amsterdam), the human who signs the page. Burgundy carries the brand, teal marks the technical and the "inspect" gesture, and gold is the annotation pen.

The mood is rigorous but warm, confident and unhurried. Marquees run for 140 seconds a lap, scroll reveals are slow fades, and nothing shouts. The site speaks to scientists who punish sloppiness, so decoration is always instrument-derived (grids, orbitals, waves, spectra) rather than ornamental.

It explicitly rejects generic SaaS (gradient blobs, glossy agency polish, pill-and-shadow cards) and clinical sterility (cold white-and-blue biotech clichés).

**Key Characteristics:**
- Flat and bordered: depth comes from color blocks and 1px hairlines, not shadows.
- Burgundy-900 as the dark field for header, hero, process and next step; the footer is the one exception, a cooler Teal Night, so it reads as its own block; paper and white alternate in between.
- Mono uppercase labels as the connective tissue (indexes, hints, capsules).
- Service scope sits one deliberate gesture away (the flip), signalled by a teal "Inspect scope" hint that keeps pulsing.
- Script type is rare: one quote, never headings.
- Three accents rotate in sequence (burgundy, teal, gold) across numbered items.

## Colors

A burgundy-led palette with a teal technical accent and a gold annotation accent over warm-grey paper.

### Primary
- **Burgundy Ink** (#3A1020): the dark field: header, hero, How it works, next step. (The footer is Teal Night, below.)
- **Burgundy** (#7E2040): primary button, indexes, tag badges, active dots.
- **Burgundy Deep** (#5c1830): primary button hover and PWA theme color.
- **Burgundy Rose** (#c45872) and **Blush** (#e8b0be): accents and hairlines on dark (`rgba(232,176,190,0.28)` as `line-on-dark`); Burgundy Mist (#faf0f3) for the lightest tint.

### Secondary
- **Teal Deep** (#166872): accent button, feature cards, link colour for case links. Teal (#249eae) is the hover, focus ring and eyebrow dot; Teal Light (#50b5c2) is for hints on dark.
- **Teal Night** (#0a2f36): the footer ground only. Chosen over a deeper burgundy, which reads as muddy brown under the warm bokeh glows, and it breaks the seam with the Burgundy Ink next step above. Footer hairlines are `rgba(124,204,214,0.26)`, labels Teal 300 (#7cccd6).

### Tertiary
- **Gold** (#c9941e): numerals on dark, callout rule, open FAQ item, the gold capsule and bar. Gold Deep (#b5850f) is the hover.

### Neutral
- **Paper** (#f8f6f7) and **White** (#ffffff) alternate section grounds; **Paper Rule** (#dedadb) is every hairline on light.
- **Graphite** (#2d2a2b) for headings, Graphite Soft (#454142) for body, Graphite Muted (#5e5a5b) for secondary text.

### Named Rules
**The Three-Pen Rule.** Burgundy, teal and gold rotate across sets of three (bars, timeline dots, article rules). Never use all three inside one component, and never add a fourth hue.

**The Dark Field Rule.** Dark sections are Burgundy Ink, with one owner-approved exception: the footer is Teal Night (#0a2f36). Never black or grey. Pure #000 and #fff text on large areas are avoided; body on dark is `rgba(248,246,247,0.85)`.

## Typography

**Display / Body Font:** Gotham (400, 500, 700 self-hosted; Montserrat fallback). **Label Font:** system mono stack. **Script Font:** Amsterdam One (Yellowtail fallback).

Gotham Medium at tight tracking gives headlines a confident, geometric voice; mono labels read as instrument readouts. Weight 700 is loaded but headings stay at 500.

### Hierarchy
- **Display** (500, clamp 36-56px, 1.14, -0.02em): hero and section headlines; 44px under 1080px, 36px under 720px.
- **Headline** (500, clamp 30-36px, 1.22, -0.01em): secondary section headings.
- **Title** (500, 20px/28px; 24px for contrast panels, 28px for timeline stages): card and stage titles.
- **Body** (400, 16px/26px; large 18/28, small 13/20): copy; measure capped at 560px (380px for narrow notes).
- **Label** (mono 500, 11px/16px, uppercase, 0.08em): eyebrows, index numbers, scope labels, specs. 13px in capsules.
- **Script** (Amsterdam, 28px, 1.55): the single "overwhelmed" quote only.

### Named Rules
**The One Signature Rule.** Amsterdam script appears once per page as a human voice. It is never a heading or a label.

## Layout

A 1200px container with fluid gutters (`clamp(16px, 4vw, 48px)`) and vertical section rhythm of `clamp(48px, 8vw, 96px)`. Sections alternate paper, white, and burgundy ink. Asymmetric two-column splits dominate headers: 5fr/7fr and 1fr/1fr with a 48px gap. Card grids are 3-up (24px gap) or 2-up (32px gap). Breakpoints: 1080px collapses all splits to one column; 720px stacks the header nav (scrollable row), grids, timeline (vertical axis) and footer to two columns.

Section openers use eyebrow-with-dot, then a headline pushed 28-72px below, giving an unhurried cadence. Spectrum stripes (4px gradient) divide light sections; registration-cross hairlines divide dark ones.

## Elevation & Depth

Flat by default. Hierarchy is carried by tonal blocks (paper, white, burgundy ink, teal deep) and 1px hairlines; hover changes the border colour to Burgundy 300 rather than lifting.

**Shadow Vocabulary**
- **Carousel lift** (`0 4px 20px rgba(0,0,0,0.06)`): the active case panel only.

### Named Rules
**The Hairline Rule.** Separation is a 1px border (`#dedadb` on light, `rgba(232,176,190,0.28)` on dark). Do not add shadows to cards.

## Shapes

Gently rounded and consistent: 8px for buttons, cards, capsules and bars; 12px for large callouts and contrast panels; 4px for tag badges. Dots are circles (7px eyebrow dot); timeline dots are square. Accent cards use a 3-4px left rule (gold callout, burgundy/teal/gold article panels).

## Components

### Buttons
Quiet and rectangular-ish: 42px tall, 12px 20px padding, 14px Gotham Medium, 8px radius, 1px transparent border. Primary is Burgundy with Burgundy Deep hover; Accent is Teal Deep; Gold carries Burgundy 950 text (never white) and lightens to Gold 400 on hover; Outline is Burgundy text with a Burgundy 300 border, filling Burgundy on hover; Inverse is white on burgundy ink for dark sections; Ghost is white on dark with a hairline border. Hover transitions 160ms; active nudges 1px down. Focus is a 2px Teal outline with 2px offset.

### Text link
14px Medium with a 16px arrow that slides 4px right on hover; colour moves to Teal.

### Capsule marquee
Mono uppercase pill-rectangles (52px tall, 8px radius) scrolling in two opposed rows (140s/150s). Outlined by default; accented capsules fill teal (or burgundy on dark) and gold.

### Service card (signature)
Nine flip cards in three labelled groups (Lead, Position, Launch and grow), each group introduced by a dot-and-hairline heading. The front shows a 20px title, a mono two-digit index, a one-line description and a teal mono "Inspect scope" hint. Click, Enter or Space turns the card over (`rotateY`, 520ms ease-out-expo) to a Burgundy Ink back carrying the title, a gold `NN / SPEC` index, the deliverables at 14px/22px and a "Back to summary" hint. The card is one `role="button"` with `aria-expanded` and a per-card `aria-label` that names the action. Hover darkens the border to Burgundy 300.

All nine cards share one height. A script measures the tallest card and sets `--card-h` on the group wrapper, re-measuring on load, resize and font load, so a longer back never makes the grid ragged. The "Inspect scope" hint is Teal 700 and pulses continuously (2s, opacity .55 to 1, lifting to Teal 500) while on screen; this is a deliberate owner decision, so do not cap the iterations. Without JavaScript, or with reduced motion, both faces show as plain stacked text and nothing rotates.

### Cards and panels
White, 1px Paper Rule border, 8px radius (12px for large panels), 40-48px padding. Feature variants fill Teal Deep with white text. Article panels add a 4px left rule in the three-pen sequence.

### Case carousel
Five overlapping 400px panels (300px under 720px): centre active at scale 1, sides at 0.88 and 50% opacity, 450ms transition. Each panel carries a counter and tag, a title, a description, an **Outcome** line and an "Ask about this work" link. The Outcome line is the proof point: a mono burgundy label over a 15px/24px weight-500 sentence in Graphite, set darker than body copy so it reads first. Its wording is supplied by the owner from real work and must not be edited or invented. Stage height is 540px (640px under 720px) to fit the Outcome line. Inactive panels are `inert` and `aria-hidden`; arrow keys act only when focus is inside the carousel. Dots stretch to a 20px burgundy pill when active.

### Hero video control
A 42px square button, bottom right of the hero, with a 1px `line-on-dark` border and 8px radius. It pauses and plays the background video; its icon and label follow the video's real `play` and `pause` events, and the video starts paused when the browser reports data-saver. Hidden under reduced motion, where the poster replaces the video.

### Accordion (FAQ)
Hairline Graphite Muted rules; open item floods Gold with an 8px radius and a rotating plus; panel animates via `grid-template-rows` in 250ms.

### Navigation
Sticky burgundy ink header, 60px logo, 14px Gotham Book links in Paper that turn Teal on hover; nav becomes a scrollable second row under 720px.

### Footer
Teal Night (#0a2f36) block that closes the page, set against the Burgundy Ink next-step section above it. A 4px spectrum stripe opens it; the 28px graph-paper grid starts at that hard edge (no fade, so the texture change is part of the divider); two soft teal glows stay. Layout mirrors the next step: 5fr/7fr split with a 48px gap. Left: 64px reversed logo, one-line descriptor (the page title wording), and the contact email with a hairline underline. Right: three link columns (Pages, Social, Legal), each headed by a mono 11px Teal 300 label with a Three-Pen dot (teal, gold, burgundy) over a hairline; links are 15px Gotham Medium in Paper, 36px tall, turning Gold 400 on hover; external links carry a small arrow and a screen-reader "opens in a new tab". Bottom bar: hairline, mono copyright, "Back to top". Under 720px it stacks: brand block, then Pages left with Social over Legal on the right.

## Do's and Don'ts

### Do:
- **Do** use Burgundy Ink (#3A1020) for every dark section except the footer (Teal Night #0a2f36), and Burgundy (#7E2040) for primary actions.
- **Do** label with mono uppercase 11px and `NN /` indexes to keep the lab-notebook voice.
- **Do** separate surfaces with 1px hairlines and tonal blocks; keep radii at 4/8/12px.
- **Do** keep the 2px Teal focus ring and honour `prefers-reduced-motion` (poster replaces video, marquees stop, cards stop flipping and show both faces).
- **Do** keep every service card the same height and the "Inspect scope" hint teal.
- **Do** give any autoplaying motion a pause control.
- **Do** cap body measure near 560px and keep headlines at weight 500 with negative tracking.

### Don't:
- **Don't** use gradient blobs, glossy shadows, or pill-and-glow cards (generic SaaS).
- **Don't** drift toward cold white-and-blue lab imagery (clinical sterile).
- **Don't** set Amsterdam script as a heading or label; it is a single signature quote.
- **Don't** use more than one of burgundy, teal and gold as a fill inside a single component, or introduce a fourth hue.
- **Don't** limit the hint pulse, reword the Outcome lines, or invent outcomes, names or testimonials.
- **Don't** use pure black or grey for dark sections, or add box-shadows beyond the carousel lift.

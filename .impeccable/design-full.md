---
name: Marketing Analytx
description: Full Expression for Your Science. A burgundy, teal and gold lab-notebook system for science-literate marketing.
colors:
  burgundy-char: "#1c0810"
  burgundy-ink: "#3A1020"
  burgundy-deep: "#5c1830"
  burgundy: "#7E2040"
  burgundy-wine: "#962848"
  burgundy-bright: "#a83050"
  burgundy-rose: "#c45872"
  burgundy-petal: "#d88498"
  burgundy-blush: "#e8b0be"
  burgundy-mist: "#faf0f3"
  teal-night: "#0a2f36"
  teal-dark: "#0f4d54"
  teal-deep: "#166872"
  teal-mid: "#1d8390"
  teal: "#249eae"
  teal-light: "#50b5c2"
  teal-pale: "#7cccd6"
  gold-dark: "#8b6a08"
  gold-deep: "#b5850f"
  gold: "#c9941e"
  gold-light: "#d6ac4a"
  graphite: "#2d2a2b"
  graphite-soft: "#454142"
  graphite-muted: "#5e5a5b"
  graphite-faint: "#b8b4b5"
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
  button-accent:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "42px"
  button-accent-hover:
    backgroundColor: "{colors.teal-dark}"
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.burgundy-char}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "42px"
  button-gold-hover:
    backgroundColor: "{colors.gold-light}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.burgundy}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
    height: "42px"
  button-outline-hover:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.white}"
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
    padding: "32px"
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
  page-hero:
    backgroundColor: "{colors.burgundy-ink}"
    textColor: "{colors.paper}"
    typography: "{typography.headline}"
  callout:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.graphite}"
    padding: "20px 24px"
  table-header:
    backgroundColor: "{colors.burgundy-ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    padding: "12px 16px"
  timeline-marker:
    backgroundColor: "{colors.burgundy}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    size: "48px"
  request-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.graphite-muted}"
    rounded: "{rounded.lg}"
    padding: "40px 48px"
  cta-panel:
    backgroundColor: "{colors.burgundy-mist}"
    textColor: "{colors.graphite-muted}"
    rounded: "{rounded.lg}"
    padding: "32px 40px"
  dialog:
    backgroundColor: "{colors.white}"
    textColor: "{colors.graphite-soft}"
    rounded: "{rounded.lg}"
    padding: "40px"
  nav-dropdown:
    backgroundColor: "{colors.burgundy-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "8px"
  diagnostic-option-selected:
    backgroundColor: "{colors.burgundy-mist}"
    textColor: "{colors.graphite-soft}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
---

# Design System: Marketing Analytx

## Overview

**Creative North Star: "The Lab Notebook"**

A rigorous record. The system borrows from instrument documentation: mono spec labels, numbered indexes (`01 / SPEC`), registration crosses, 28px grid paper, hairline rules. Against that precision sits a deep burgundy field and an Amsterdam script quote. Burgundy carries the brand, teal marks the technical and the "inspect" gesture, and gold is the annotation pen.

The mood is rigorous but warm, confident and unhurried. Marquees run for 140 seconds a lap, scroll reveals are slow fades, and nothing shouts. The site speaks to scientists who punish sloppiness, so decoration is always instrument-derived (grids, orbitals, waves, spectra) rather than ornamental.

It explicitly rejects generic SaaS (gradient blobs, glossy agency polish, pill-and-shadow cards) and clinical sterility (cold white-and-blue biotech clichés).

**Key Characteristics:**
- Flat and bordered: depth comes from color blocks and 1px hairlines, not shadows.
- Burgundy-900 as the dark field for header, hero, process and next step; the footer is the one exception, a cooler Teal Night, so it reads as its own block; paper and white alternate in between.
- Mono uppercase labels as the connective tissue (indexes, hints, capsules).
- Service scope sits one deliberate gesture away (the flip), signalled by a teal "Click to reveal scope" hint that keeps pulsing.
- Three accents rotate in sequence (burgundy, teal, gold) across numbered items.

## Colors

A burgundy-led palette with a teal technical accent and a gold annotation accent over warm-grey paper.

### Primary
- **Burgundy Ink** (#3A1020): the dark field: header, hero, the home Velocity Diagnostic band, next step. (The footer is Teal Night, below.)
- **Burgundy** (#7E2040): primary button, indexes, tag badges, active dots.
- **Burgundy Deep** (#5c1830): primary button hover and PWA theme color.
- **Burgundy Rose** (#c45872) and **Blush** (#e8b0be): accents and hairlines on dark (`rgba(232,176,190,0.28)` as `line-on-dark`); Burgundy Mist (#faf0f3) for the lightest tint. Rose is never small text: at 11px it fails 4.5:1 on both Burgundy Ink and white, so small labels take Burgundy Petal on dark (6.0:1) and Burgundy on light (9.7:1).

### Secondary
- **Teal Deep** (#166872): accent button, feature cards, link colour for case links. Teal (#249eae) is the hover, focus ring and eyebrow dot; Teal Light (#50b5c2) is for hints on dark.
- **Teal Night** (#0a2f36, `--teal-900`): the footer ground only. Chosen over a deeper burgundy, which reads as muddy brown under the warm bokeh glows, and it breaks the seam with the Burgundy Ink next step above. Footer hairlines are `rgba(124,204,214,0.26)`, labels Teal 300 (#7cccd6).

### Tertiary
- **Gold** (#c9941e): numerals on dark, callout rule, open FAQ item, the gold capsule and bar. Gold Deep (#b5850f) is the hover.

### Neutral
- **Paper** (#f8f6f7) and **White** (#ffffff) alternate section grounds; **Paper Rule** (#dedadb) is every hairline on light.
- **Graphite** (#2d2a2b) for headings, Graphite Soft (#454142) for body, Graphite Muted (#5e5a5b) for secondary text. Graphite Faint (#b8b4b5) is the neutral left rule on the diagnostic status panel before a result exists.

### Ramp steps in use
The full ramps live as `--burgundy-*`, `--teal-*`, `--gold-*` and `--grey-*` custom properties in `styles.css`. Beyond the named colours above, these steps carry real roles:
- **Burgundy Char** (#1c0810): text on Gold (gold button, gold timeline marker). Never a ground.
- **Burgundy Wine** (#962848): decline-button hover in the cookie banner.
- **Burgundy Petal** (#d88498): the hover border on every bordered card, outline-button border, breadcrumb links on dark, selected diagnostic option border, and small mono labels on dark (article metadata, white-paper contents numbers).
- **Teal Mid** (#1d8390): feature-card hover.
- **Teal Dark** (#0f4d54, `--teal-800`): accent-button hover and the cookie banner's Accept hover. (Teal Mid with white text is 4.47:1, just under AA, so it is not used behind button text.)
- **Teal Pale** (#7cccd6): footer labels and dots, cookie-banner links.
- **Gold Light** (#d6ac4a): gold-button hover, footer link hover. **Gold Dark** (#8b6a08): gold text on light grounds (the mid diagnostic band title), where Gold itself is too light.

### Named Rules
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
- **Script** (Amsterdam, 28px, 1.55): the "overwhelmed" quote on the home page.

Inner pages step the scale down by one: the page-hero `h1` and every section opener set at Headline size, and only the home hero uses Display. Long-form headings (blog, white paper, legal) are Title size; white-paper section headings add a mono burgundy index and a trailing hairline. Legal copy is 14px/24px. Stat numbers reuse Display size in Burgundy (Gold on dark); the diagnostic score is 32-40px with tabular figures. Mono labels never go below 11px.

Headings (`h1`-`h4`) use `text-wrap: balance` and paragraphs and list items `text-wrap: pretty`, site-wide in `styles.css`, so lines stay even and no paragraph ends on a lone word.

## Layout

A 1200px container with fluid gutters (`clamp(16px, 4vw, 48px)`) and vertical section rhythm of `clamp(48px, 8vw, 96px)`. Sections alternate paper, white, and burgundy ink. Asymmetric two-column splits dominate headers: 5fr/7fr and 1fr/1fr with a 48px gap. Card grids are 3-up (24px gap) or 2-up (32px gap). Breakpoints: 1080px collapses all splits to one column; 720px swaps the header nav for a menu button, stacks grids and the timeline (vertical axis), and takes the footer to two columns. Desktop-only rules start at 721px so the two never overlap.

Section openers use eyebrow-with-dot, then a headline pushed 28-72px below, giving an unhurried cadence. Spectrum stripes (4px gradient) divide light sections; registration-cross hairlines divide dark ones.

Inner pages share one skeleton (`inner.css`): a Burgundy Ink page hero (7fr/5fr split, bottom-aligned, content capped at 640px) with a mono breadcrumb above it, then alternating paper, white and dark sections, each opened by eyebrow plus Headline with `clamp(32px, 4vw, 48px)` below, and a Burgundy Ink next-step block before the footer. Grids reflow 3 → 2 → 1 columns at 1080px and 720px. Long-form reading (blog, white papers, legal) sits in a centred 720px column with paragraphs held to the 560px measure and lists to 540px (the measure less their indent), white-paper lists included. The same 560px measure holds for cookie-banner copy and FAQ answers (616px panels less 28px padding each side). The Velocity Diagnostic is a 1fr/340px split whose score sidebar sticks at 100px from the top beside the questions, result and report; under 1080px it follows the questions, matching the source and focus order.

## Elevation & Depth

Flat by default. Hierarchy is carried by tonal blocks (paper, white, burgundy ink, teal deep) and 1px hairlines; hover changes the border colour to Burgundy 300 rather than lifting.

**Shadow Vocabulary**
- **Carousel lift** (`0 4px 20px rgba(0,0,0,0.06)`): the active case panel only.

Three non-shadow depth cues exist. On the home page a fixed canvas of soft radial glows (Teal Deep, Teal, Gold, Burgundy) sits behind the content, stronger over dark sections (22%) than light ones (15%). It drifts very slowly, redrawing about ten times a second and on scroll (never more than once a frame), stops in a hidden tab or when the visitor pauses motion, and is removed under reduced motion. The thank-you dialog's backdrop is Burgundy Ink at 72% (`rgba(58,16,32,0.72)`), never grey. A gated white-paper excerpt fades to white over its last 260px so the text runs under the request card (which overlaps it by 32px) instead of stopping dead.

### Named Rules
**The Hairline Rule.** Separation is a 1px border (`#dedadb` on light, `rgba(232,176,190,0.28)` on dark). Do not add shadows to cards.

## Shapes

Gently rounded and consistent: 8px for buttons, cards, capsules and bars; 12px for contrast panels; 4px for tag badges. Dots are circles (7px eyebrow dot); timeline dots are square. Accent cards use a 3-4px left rule (gold callout, burgundy/teal/gold article panels). The 4px left rule is the system's way of saying "this panel matters": the gold callout and blockquote, the burgundy request card and diagnostic interpretation, and the diagnostic status panel, whose rule changes to the band colour. Callouts square their left corners (`0 8px 8px 0`) so the rule meets the edge cleanly.

## Components

### Buttons
Quiet and rectangular-ish: 42px tall, 12px 20px padding, 14px Gotham Medium, 8px radius, 1px transparent border. Primary is Burgundy with Burgundy Deep hover; Accent is Teal Deep, darkening to Teal Dark on hover; Gold carries Burgundy 950 text (never white) and lightens to Gold 400 on hover; Outline is Burgundy text with a Burgundy 300 border, filling Burgundy on hover; Inverse is white on burgundy ink for dark sections; Ghost is white on dark with a hairline border. Hover transitions 160ms; active nudges 1px down. Focus is a 2px Teal outline with 2px offset.

Every "Book a call" goes to the Microsoft Bookings page in a new tab, the header button included, never to /contact/. A booking button without its own icon carries the small up-right arrow (`.ext-icon`, 14px), and every booking link carries screen-reader text "(opens in a new tab)".

### Text link
14px Medium with a 16px arrow that slides 4px right on hover; colour moves to Teal.

### Capsule marquee
Mono uppercase pill-rectangles (52px tall, 8px radius) scrolling in two opposed rows (140s/150s). Outlined by default; accented capsules fill teal (or burgundy on dark) and gold. Gold capsules always carry Burgundy Char text, on the dark band too. The rows stop under reduced motion and pause with the motion control.

### Service card (signature)
Nine flip cards in three labelled groups (Lead, Position, Launch and grow), each group introduced by a dot-and-hairline heading. The front shows a 20px title, a mono two-digit index, a one-line description and a teal mono "Click to reveal scope" hint. The back is Burgundy Ink, with the title, a gold `NN / SPEC` index, the deliverables at 14px/22px, a "Full scope" link to the service's own page and a "Back to summary" hint. Turning over is `rotateY`, 520ms ease-out-expo. The first card is titled "Marketing leadership (fractional CMO)" so it matches the menu's Fractional CMO page. Hover darkens the border to Burgundy 300.

The two hints are real buttons (24px tall targets, `aria-expanded` on the front one, each described by the card title), and a click anywhere else on the card also turns it; a click on the "Full scope" link just follows the link. The hidden face is `inert`, so its link and button can't be focused, and after a flip focus moves to the visible face's button. The card itself is a plain container, never a `role="button"`, because it holds a link.

Where cards sit side by side they share one height: a script measures the tallest card and sets `--card-h` on the group wrapper, re-measuring on load, resize and font load, so a longer back never makes the grid ragged. In the one-column phone layout each card keeps its natural height. The "Click to reveal scope" hint is Teal 700 and pulses continuously (2s, opacity .55 to 1, lifting to Teal 500) while on screen; this is a deliberate owner decision, so do not cap the iterations. The only thing that stops it is the visitor pressing the motion control. Without JavaScript, or with reduced motion, both faces show as plain stacked text, nothing rotates, and the hint buttons are hidden (the link stays).

### Cards and panels
White, 1px Paper Rule border, 8px radius (12px for large panels), 32px padding on inner-page cards and 48px on home-page panels. Hover darkens the border to Burgundy Petal over 160ms; nothing lifts. Feature variants fill Teal Deep with white text (Teal Mid border on hover). Article panels add a 4px left rule, rotating burgundy, teal and gold across a set. On the white papers and blog lists each card is one link (`card-link`): a flex column whose "Read" cue sits at the bottom so the cues line up across a row, and whose accessible name is the card title (`aria-labelledby`), with the summary (and date) as its description.

### Case carousel
Five overlapping 400px panels, rendered in the page HTML from `_data/cases.yml` (so they show without JavaScript, as a plain grid, and search engines can read them) (300px under 720px): centre active at scale 1, sides at 0.88 and 50% opacity, 450ms transition. Each panel carries a counter and tag, a title, a description, an **Outcome** line and an "Ask about this work" link. The Outcome line is the proof point: a mono burgundy label over a 15px/24px weight-500 sentence in Graphite, set darker than body copy so it reads first. Its wording is supplied by the owner from real work and must not be edited or invented. Stage height is 540px (640px under 720px) to fit the Outcome line. Inactive panels are `inert` and `aria-hidden`; arrow keys act only when focus is inside the carousel. Dots stretch to a 20px burgundy pill when active. The arrows and dots stay hidden until the script runs. Under 720px the side panels show only their edge: their text is hidden so no clipped words peek in from the screen edges. "Ask about this work" opens the booking page in a new tab, like every booking link.

### Insight feed
The home page's "Latest from Insight" row: the six newest blog posts and white papers, newest first, built by Liquid from each page's front matter (`kind`, `date`, `summary`, `topic`), never written by hand. Article panels (4px left rule rotating burgundy, teal, gold) sit in a horizontal scroll-snap row: three across on desktop, two under 1080px, one at 85% width under 720px so the next card shows at the edge. Each panel carries a mono Burgundy kind label ("White paper", or "Blog · topic"), a Title-size heading, a Graphite Muted summary and a "Read paper" / "Read post" link. Two 42px carousel buttons scroll one card at a time and disable at either end; they stay hidden until the script runs, so without JavaScript the row still scrolls natively. Nothing moves by itself, and scrolling is instant under reduced motion. The white papers, blog and Insight hub lists use the same front matter and order. The blog's "Read by topic" cards are built the same way, from each post's `topic_group` (`positioning`, `pipeline` or `operations`).

### Motion pause control
A 42px square button, bottom right of the home hero, with a 1px `line-on-dark` border and 8px radius. One press pauses everything that moves on its own: the hero video, both marquee rows, the background glows and the "Inspect scope" pulse (it sets `motion-paused` on `<html>`). Motion runs by default. Its label and tooltip name what it controls: "Pause video and animations" where the video plays, "Pause animations" where it does not, switching to "Play …" when paused. The video sources sit in `data-src` and are attached only above 720px, without reduced motion and without data-saver; phones and no-JS visitors get the poster and never download the 2-3 MB file. Hidden under reduced motion, where nothing moves.

### Accordion (FAQ)
Hairline Graphite Muted rules; open item floods Gold with an 8px radius and a rotating plus; panel animates via `grid-template-rows` in 250ms.

### Navigation
Sticky burgundy ink header, 60px logo, 14px Gotham Book links in Paper that turn Teal on hover; the current section is Teal Light with a 2px underline. Seven top-level items (from `_data/nav.yml`) each carry a small chevron toggle that opens a dropdown: a Burgundy Ink panel with a `line-on-dark` border, 8px radius, 8px padding and 260px minimum width, links 9px 12px on a 4px radius that turn Teal Light over a faint blush wash (`rgba(232,176,190,0.08)`). It opens on hover, keyboard focus or the toggle (`aria-expanded`, chevron rotates), with a 160ms fade and 4px drop; the last item's panel aligns right. Chevron toggles are 24px square (negative margins keep the original footprint). At 1080px and under the full nav does not fit, so the header becomes one row: logo, Book a call, and a 40px menu button (under 720px the row is 69px tall with a 44px logo) (hairline border, 8px radius, hamburger turning to a cross). It opens a full-height Burgundy Ink panel below the header, built from the same `_data/nav.yml`: each section is a 17px row with a chevron that expands its links as an accordion, one open at a time, starting on the current section. Links are 15px in 85% Paper, indented 14px; the current page is Teal Light with a 2px Teal Light left rule. While open, the page behind stops scrolling, focus starts on the first section and stays inside the menu, and Escape or choosing a link closes it, returning focus to the button.

### Footer
Teal Night (#0a2f36) block that closes the page, set against the Burgundy Ink next-step section above it. A 4px spectrum stripe opens it; the 28px graph-paper grid starts at that hard edge (no fade, so the texture change is part of the divider); two soft teal glows stay. Layout mirrors the next step: 5fr/7fr split with a 48px gap. Left: 64px reversed logo, one-line descriptor (the page title wording), and the contact email (info@marketinganalytx.com) with the phone number stacked 8px below it, both with hairline underlines that turn Gold Light on hover. Right: three link columns (Pages, Social, Legal), each headed by a mono 11px Teal 300 label with a coloured dot (teal, gold, burgundy) over a hairline; links are 15px Gotham Medium in Paper, 36px tall, turning Gold 400 on hover; external links carry a small arrow and a screen-reader "opens in a new tab". Bottom bar: hairline, mono copyright, "Back to top". Under 720px it stacks: brand block, then Pages left with Social over Legal on the right. A "Cookie settings" text button sits with the legal links and reopens the consent banner.

### Page hero and breadcrumb
Every inner page opens on Burgundy Ink: a mono 11px breadcrumb (Burgundy Petal links turning Teal Light, faint Paper separators, current page in Paper), an eyebrow, a Headline-size white `h1`, an 85%-Paper lead at 560px, and up to two buttons (primary plus ghost or inverse). The right column of the 7fr/5fr split is optional; white papers fill it with a contents sidebar (translucent Burgundy Deep at 40%, `line-on-dark` border, 12px radius, gold mono title, Burgundy Petal mono numbers).

### Next step
The closing call to action on every inner page: Burgundy Ink, eyebrow, Headline-size white heading, one 560px sentence, and a button row. It always sits directly above the Teal Night footer.

### Callout and blockquote
Paper ground, 4px Gold left rule, 20px 24px padding, `0 8px 8px 0` radius, text in Graphite at weight 500. The home page "Sound familiar?" quote, blog blockquotes and white-paper callouts use the same treatment, so a pulled line always looks the same.

### Data table
Wrapped in a 1px Paper Rule border with an 8px radius and horizontal scroll. Header row is Burgundy Ink with mono 11px Paper labels; cells are 14px/22px Graphite Soft at 12px 16px, hairline rows, even rows banded in Paper.

### Timeline steps
A vertical list of steps separated by hairlines, each a 48px square marker (8px radius, mono 13px index) beside a Title-size heading and a 560px paragraph. Markers rotate Burgundy, Teal Deep and Gold (Gold carries Burgundy Char text). Under 720px markers shrink to 36px.

### Stat blocks
Three centred figures per row: Display-size number in Burgundy (Gold on dark) over a 14px Graphite Muted label. Only real, sourced figures go here.

### Deliverables list
Unmarked list with a 7px Teal dot per item, 12px gaps, 16px/26px Graphite Soft text.

### Case study card
The grid version of the carousel panel: white card, 32px padding, tag badge, Title-size heading, description, then a hairline and the **Outcome** label (mono Burgundy) over a 15px/24px weight-500 Graphite sentence. The same rules as the carousel apply: Outcome wording comes from the owner and is never edited or invented. On the Impact page the long form splits the body into three `case-cols` columns (24px gap), mono Situation (Burgundy), Work (Teal Deep) and Outcome (Gold Dark) labels over 13px copy, with Outcome at weight 500 in Graphite; they stack to one column (16px gap) under 720px. Tags rotate with the card's left rule: Burgundy, Teal Deep (`tag-teal`), or Gold Deep with Burgundy Char text (`tag-gold`).

### Article body (blog and legal)
A 720px centred column. Blog `h2` at Title size with a hairline beneath; body 16px/26px at a 560px measure; `strong` at weight 500 in Graphite; links Teal Deep, underlined with a 2px offset; sources at 14px and allowed to break anywhere; a hairline-topped byline. In the hero, article metadata sits under a `line-on-dark` rule as mono Burgundy Petal labels over 14px Paper values. Legal pages use the same column at 14px/24px.

### White paper reader
White ground, 720px column. Each section heading is a mono Burgundy index, the Title-size heading, then a hairline that runs to the column edge. The gated excerpt fades to white and the **request card** overlaps it: white, 1px Paper Rule border, 4px Burgundy left rule, 12px radius, 40px 48px padding, Title heading, 14px Graphite Muted copy and the embedded HubSpot form below it, with a 13px note under the form. If HubSpot's script is blocked or no form has rendered after 8 seconds, a 14px line under the form says it has not loaded and offers info@marketinganalytx.com (a mailto with the paper's title as the subject); with JavaScript off a `noscript` line says the same. The logic is shared in `site.js` (`data-hs-fallback`), and the inline `hbspt.forms.create` call is guarded so a blocked script throws no error. An **in-article CTA** panel (Burgundy Mist ground, Burgundy Blush border, 12px radius, 32px 40px padding) offers the next step partway through.

### Thank-you dialog
A native `<dialog>`: white, 1px Paper Rule border, 12px radius, up to 480px wide, 40px padding (28px 24px on small screens), a 28px/34px heading, one paragraph and a button. Backdrop is Burgundy Ink at 72%.

### Velocity Diagnostic
Ten question cards and a sticky score sidebar, introduced by a visible section heading ("Choose the answer closest to how your team works today") and a lead saying the score needs no sign-up and the report comes by email through the form under the result. Each **question card** is a white 8px-radius bordered panel with 32px padding, a mono Burgundy `NN` index and a mono Teal Deep category tag (hairline-bordered, 4px radius, sentence case in the source), an 18px/26px question, and options as full-width rows (15px/24px, 10px 12px, 8px radius) that gain a Burgundy Petal border on hover and a Burgundy Mist fill when chosen; radios use Burgundy as the accent colour. Options show no points, and their order varies by question so the best answer is not always first. Questions 2, 3, 4, 7 and 9 end with a "No one owns this yet" option (1 point, marked `data-unowned`, sent to HubSpot as 0 so it can be told apart) for founders with no marketing team. Every option is a plain sentence, with no bold lead-in label. Each question card is a fieldset named by its number and its question (`aria-labelledby`), so screen readers announce the question with the options. The **score panel** (white, 12px radius, 20px padding, kept to about 540px tall so the sticky panel fits a 1366×768 laptop screen) has a burgundy mono badge, a half-circle SVG gauge (11px mono tick labels) with a needle that eases over 500ms, a 32-40px Burgundy Ink tabular score that reads "— / 30" until all ten are answered, and a status panel (a polite live region, rewritten only when the status changes so screen readers do not repeat it) whose 4px left rule and title take the band colour (Burgundy low, Gold mid with Gold Dark text, Teal Deep high). Under the status, a 13px "Not answered yet" line links to any question skipped above the last one answered. Below a hairline at the foot of the panel sit two equal-width outline buttons side by side (10px 12px padding, 44px tall on touch screens): "See an example", which loads a 19-point example and moves to its result, and "Start again". Both ask before replacing answers the visitor gave (not ones loaded from the example). Answers are kept in `sessionStorage` by option position for the browser session, so a refresh restores them. Under 1080px, where the panel follows the questions, a slim sticky progress bar (mono "N / 10 answered" and a 4px Burgundy fill on a Paper Rule track, white ground, hairline below) sits under the header while the questions scroll. Once scored, the inactive gauge zones dim to 35%. Once all ten are answered, the status panel points to the **result** block, which appears below the questions: a white 8px-radius panel whose 4px left rule and mono "Your result" label take the band colour, fluid 24-40px padding, a 24px/32px band title with the score in Graphite Muted, the band's two to three summary paragraphs at a 560px measure (the low band's opening names only the problems the visitor's own answers to questions 1, 2 and 8 describe), a button row (Book a call, primary with the calendar icon; Get the full report, outline, jumping to the report panel), then a hairline and "Where to start": one Paper card per 1-point answer (all of them, uncapped), each with a mono Burgundy area name, "You said" (their answer) and "What good looks like" (that question's 3-point answer). With no 1-point answers it lists the 2-point answers as "Where to sharpen next"; with full marks it shows one line instead. It closes with a Book a call button carrying the calendar icon. Below it, a plain white **report panel** (no left rule, mono "Your report" label, 20px/28px title) offers the band's PDF report by email through that band's HubSpot form (new forms editor, one form per band, only the visitor's band shown). HubSpot's embed script loads only once a result exists, and the score, band and ten answers fill the forms' hidden `diagnostic_*` fields. If the script fails or no form is ready after 8 seconds (an ad blocker, usually), a line under a hairline says the form has not loaded and links to the contact page. With JavaScript off, the score panel hides its gauge, status and buttons and says the Diagnostic needs JavaScript, with a contact link. All of the result text is built from the visitor's own answers and the question text, so it never claims anything the Diagnostic does not say. Under reduced motion the needle and zones change without transition. The gauge's SVG colours are read from the `--burgundy-*`, `--gold-*`, `--teal-*` and `--grey-*` custom properties at load, never typed as hex.

### Contact form wrapper
White panel, 1px Paper Rule border, 12px radius, 40px 48px padding (28px 24px on small screens). It carries the same HubSpot fallback and `noscript` line as the white paper card, pointing to email or booking. Contact details beside it pair a mono Burgundy label with the value; the phone number is a `tel:` link. Social links sit in a 12px-gap row, each at least 24px square so the short "X" link is still an easy target.

### Cookie banner
Fixed to the bottom of the viewport on Burgundy Ink with a blush hairline above. 14.5px Burgundy Blush copy held to 560px, with Teal Pale links, and two equal buttons at least 164px wide with 14px 24px padding pushed to the far side: Accept in Teal Deep (Teal Dark on hover), Decline in Burgundy (Burgundy Wine on hover). Focus ring is Teal Light on this dark ground. Under 720px the banner shrinks to about 144px (a quarter of a phone screen): 14px 20px padding, a shorter two-sentence version of the copy at 13.5px, and both buttons sharing one full-width row. The mobile menu adds bottom padding while the banner is up so its last links stay reachable.

### Thank-you and 404 pages
A centred 560px column with twice the section padding: mono Burgundy code or eyebrow, Headline-size heading, one paragraph, one button.

## Do's and Don'ts

### Do:
- **Do** use Burgundy Ink (#3A1020) for every dark section except the footer (Teal Night #0a2f36), and Burgundy (#7E2040) for primary actions.
- **Do** label with mono uppercase 11px and `NN /` indexes to keep the lab-notebook voice.
- **Do** separate surfaces with 1px hairlines and tonal blocks; keep radii at 4/8/12px.
- **Do** keep the 2px Teal focus ring and honour `prefers-reduced-motion` (poster replaces video, marquees and glows stop, scroll reveals and scroll-linked animations are off, cards stop flipping and show both faces).
- **Do** make every scroll-revealed element visible at rest: hide it only when the reveal will run (not under reduced motion, and a `<noscript>` style shows it with JavaScript off).
- **Do** send every "Book a call" to the booking page in a new tab, with the arrow cue and "(opens in a new tab)" text.
- **Do** keep side-by-side service cards the same height and the "Click to reveal scope" hint teal.
- **Do** give any autoplaying motion a pause control; on the home page, register it with the one motion pause control rather than adding another button.
- **Do** cap body measure near 560px and keep headlines at weight 500 with negative tracking.
- **Do** build every new inner page on the shared skeleton (Burgundy Ink page hero with breadcrumb, alternating paper and white sections, Burgundy Ink next step), with headings one step below the home page.
- **Do** mark a panel that matters with a 4px left rule (Gold for callouts, Burgundy for requests and results), not with a fill or a shadow.
- **Do** set long-form reading in the 720px column with paragraphs at the 560px measure.
- **Do** give every control a tap target of at least 24px square, extending the hit area with padding or negative margins when the visual mark is smaller.
- **Do** style new markup with component classes. The `u-*` utilities at the end of `styles.css` (margins, token colours, measure) exist to replace legacy inline styles and carry `!important` to match them; use them sparingly. Layout helpers in `inner.css` (`stack` with `stack-4/8/32`, `split-middle`, `card-span-all`, `section-compact`, `btn-row-center`, `eyebrow-center`, `formula`, `intro-block`, `reg-divider-band`) cover the rest. No page carries a `style=""` attribute; never add one.

### Don't:
- **Don't** use gradient blobs, glossy shadows, or pill-and-glow cards (generic SaaS).
- **Don't** drift toward cold white-and-blue lab imagery (clinical sterile).
- **Don't** introduce a hue outside the fixed burgundy, teal and gold palette.
- **Don't** limit the hint pulse, reword the Outcome lines, or invent outcomes, names or testimonials.
- **Don't** use pure black or grey for dark sections, or add box-shadows beyond the carousel lift.
- **Don't** reach for a hex value outside the `--burgundy-*`, `--teal-*`, `--gold-*` and `--grey-*` ramps in `styles.css`; use the custom property.
- **Don't** fill stat blocks with estimates or placeholders; a figure appears only when it is real and sourced.
- **Don't** set small text in Burgundy Rose (#c45872); use Burgundy Petal on dark and Burgundy on light.
- **Don't** hard-code an inline multi-column grid; it cannot collapse on phones. Use `grid-3`, `stat-row`, `case-cols` or a new class with a 720px rule.

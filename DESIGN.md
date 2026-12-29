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

<!-- impeccable:design-map -->
Name: Marketing Analytx
Colors: primary: burgundy-ink #3A1020; secondary: teal-deep #166872; tertiary: gold #c9941e; neutral: graphite #2d2a2b; primary: burgundy #7E2040; secondary: teal #249eae (+3 more in the sidecar)
Fonts: Gotham (display, headline, title, body); SF Mono (label); Amsterdam (script)
Type sizes: display clamp(36px, 5vw, 56px), headline clamp(30px, 4vw, 36px), title 20px, body 16px, label 11px, script 28px
Spacing: gutter clamp(16px, 4vw, 48px), section clamp(48px, 8vw, 96px), container 1200px
Radius: sm 4px, md 8px, lg 12px
North Star: "The Lab Notebook"
Rules:
- The Dark Field Rule. Dark sections are Burgundy Ink, with one owner-approved exception: the footer is Teal Night (#0a2f36).
- The Hairline Rule. Separation is a 1px border (`#dedadb` on light, `rgba(232,176,190,0.28)` on dark).
Elevation:
- Carousel lift: 0 4px 20px rgba(0,0,0,0.06)
Don't:
- Don't use gradient blobs, glossy shadows, or pill-and-glow cards (generic SaaS).
- Don't drift toward cold white-and-blue lab imagery (clinical sterile).
- Don't introduce a hue outside the fixed burgundy, teal and gold palette.
- Don't limit the hint pulse, reword the Outcome lines, or invent outcomes, names or testimonials.
- Don't use pure black or grey for dark sections, or add box-shadows beyond the carousel lift.
- Don't reach for a hex value outside the `--burgundy-*`, `--teal-*`, `--gold-*` and `--grey-*` ramps in `styles.css`; use the custom property.
- Don't fill stat blocks with estimates or placeholders; a figure appears only when it is real and sourced.
- Don't set small text in Burgundy Rose (#c45872); use Burgundy Petal on dark and Burgundy on light.
- Don't hard-code an inline multi-column grid; it cannot collapse on phones.
Do:
- Do use Burgundy Ink (#3A1020) for every dark section except the footer (Teal Night #0a2f36), and Burgundy (#7E2040) for primary actions.
- Do label with mono uppercase 11px and `NN /` indexes to keep the lab-notebook voice.
- Do separate surfaces with 1px hairlines and tonal blocks; keep radii at 4/8/12px.
- (+11 more)
Components (31): Buttons, Text link, Capsule marquee, Service card (signature), Cards and panels, Case carousel, Insight feed, Motion pause control, Accordion (FAQ), Navigation, Footer, Next step, Callout and blockquote, Data table, Timeline steps, Stat blocks, Deliverables list, Case study card, White paper reader, Thank-you dialog, Velocity Diagnostic (+10 more in DESIGN.md)
Map: styles.css
Map: inner.css
Map: _data/cases.yml
Map: _data/nav.yml
Full: .impeccable/design-full.md (read a section when you need its detail)

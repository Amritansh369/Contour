# Contour Coffee — 3-Page Website

A small-batch coffee roastery website built with plain HTML, CSS, and JavaScript (no frameworks, no build step).

## Concept

Contour Coffee roasts and logs every batch's **roast curve** — a chart of temperature over time from charge to drop. That idea drives the whole design: warm ink/parchment tones represent the roast itself, while a cool teal represents the "cooling tray" stage — a color duality grounded in the actual craft rather than picked for decoration.

## Pages

| File | Purpose |
|---|---|
| `index.html` | **Home.** Hero section with an animated SVG roast-curve chart (draws itself in on load, with phase markers for charge / turning point / first crack / drop), a grid of three featured single-origin coffees with tasting stats, and a "why we chart every batch" section. |
| `about.html` | **Process.** A five-step, numbered walkthrough of the actual roasting workflow (source → sample roast → dial in curve → production roast → rest & cup), plus a short team blurb and company stats. |
| `contact.html` | **Visit & Contact.** Roastery address and hours, a contact form with live client-side validation (name / email / message), and an FAQ built with native `<details>` elements (no JS required). |

## Shared files

- **`style.css`** — All design tokens (colors, type, spacing) and component styles for all three pages.
- **`script.js`** — Shared behavior:
  - Mobile nav toggle (hamburger menu, closes on link tap)
  - Contact form validation (inline errors, highlights invalid fields, shows a success/error status message on submit)

## Features

- Fully responsive — collapses to a single column and a mobile nav menu below ~760px
- Keyboard-accessible focus states on all interactive elements
- Respects `prefers-reduced-motion` (disables the roast-curve draw-in animation and other transitions)
- No dependencies beyond Google Fonts (Fraunces, Inter, JetBrains Mono) — everything else is hand-written HTML/CSS/JS
- Contact form validates entirely in the browser; there's no backend, so submitting just simulates a send (swap in your own form endpoint if you want it to actually deliver messages)

## Running it

No build step needed. Open `index.html` directly in a browser, or serve the folder with any static file server, e.g.:

```bash
cd contour-coffee
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customizing

- **Colors/fonts:** edit the `:root` variables at the top of `style.css`.
- **Copy/content:** all text lives directly in the HTML files — no CMS or data file to hunt through.
- **Roast curve chart:** the SVG path and markers are hand-coded in `index.html` under `#roast-curve` — adjust the `d` attribute of `.roast-path` and the `<circle>`/`<text>` positions in each `.curve-marker` group to plot a different curve.

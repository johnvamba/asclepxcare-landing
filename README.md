# AsclepXCare — marketing site

The public landing page for AsclepXCare. It's built with Next.js (App Router) and exported as a static site.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the static site to ./out
npm start          # serves ./out locally
```

`./out` is plain HTML, CSS and JS, so it can go on any static host: Vercel, Netlify, S3 + CloudFront, or nginx next to the app.

## Before you publish

- **`site.config.ts`**: set `url` (your domain), `contactEmail` (where every "Book a demo" button sends email) and,
  if you want a Sign in button, `appUrl`. The domain and email in this file are placeholders.
- **`lib/content.ts`**: prices, plan features, add-ons, the program library and the FAQ. Pricing follows the
  2026-11-05 draft (Starter $249 / Practice $749 / Network from $2,500). Change the numbers here and the plan
  cards and the calculator both update.

## Design

The site uses AsclepXCare design system 1.0, the same tokens as `resources/css/tokens.css` in the app:

- Source Serif 4 for headings, Barlow for body text, IBM Plex Mono for codes
- the slate-blue accent, zero radius, 2px rules and blueprint-framed cards
- motion that eases out on enter and never bounces

On top of that it adds a technical-drawing layer: dark blueprint panels, registration marks that settle into
place on scroll, dimension lines, and a title block on each module showing its roadmap phase and FHIR resources.
Fonts are self-hosted through `@fontsource`, so nothing loads from Google.

| File | What |
|---|---|
| `app/page.tsx` | Every section, in order |
| `app/globals.css` | Tokens, base styles, and the styles for each section |
| `components/HeroSchematic.tsx` | The animated hero drawing: a reading, then its alert, task, logged time and billing code |
| `components/mockups/Mockups.tsx` | Product screens redrawn in the design system (worklist, care plan, alerts, worksheet, portal, referral) |
| `components/ProductTour.tsx` | The product tour tabs (arrow keys move between tabs) |
| `components/ProgramLibrary.tsx` | The 23-program library with a category filter |
| `components/TierBand.tsx` | The systolic BP tier band, cycling through example readings |
| `components/Pricing.tsx` | The plan cards and the active-patient calculator |
| `public/screens/` | Real screenshots from the demo organization |
| `components/CareTeam.tsx` | The care team as scale figures on one floor line |
| `public/illustrations/` | Recoloured Humaaans illustrations (generated, see below) |
| `scripts/illustrations.py` | Rebuilds `public/illustrations/` from the Humaaans source files |

## Illustrations

The people are [Humaaans](https://www.humaaans.com/) by Pablo Stanley, recoloured into the design system's palette:
slate blues, clinical teal, white coats and one muted warm accent. Skin tones vary across the cast, and a few
figures are composed from single pieces (head, body, bottom). To change a figure, its colours or a scene, edit the
script and run:

```bash
python3 scripts/illustrations.py "D:/opensource/Flat Assets" public/illustrations
```

Credit is in the footer.

All names and figures shown in the drawings and screens are synthetic demo data. Animations are off when the
visitor's system asks for reduced motion.

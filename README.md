# Atelier Kroyu — prototype

A working slice of the sewing/pattern-making academy site: hero, courses
grid, and pattern-library teaser, wired up with three thematic
animations and full Geo-SEO schema generation.

## Stack (and why)

- **Next.js 14 (App Router)** — SSR/SSG for SEO, file-based routing scales
  cleanly to the multi-location geo pages the brief asks for.
- **Tailwind** — design tokens (`tailwind.config.ts`) map directly to the
  palette/type decisions below, no ad-hoc inline styling.
- **Framer Motion** only, no Three.js/GSAP — the three animations
  (measuring tape, stitched reveal, fabric ripple) are all achievable
  with `motion` + a 2D canvas. Adding GSAP or WebGL for this scope would
  be dead weight; add it later only if you build the full 3D garment
  preview from the brief.

## Design tokens actually used

| Token | Value | Role |
|---|---|---|
| `ink` | `#14110D` | page background |
| `char` | `#1D1A15` | card/panel surface |
| `parchment` | `#F3EEE2` | primary text |
| `brass` | `#C9A227` | accent — CTAs, active tape ticks |
| `rust` | `#B5502D` | secondary accent (reserved, not yet used on homepage) |
| `thread` | `#8A7F68` | hairlines, stitched borders |

Type: **Fraunces** (display, editorial serif — feels hand-drafted, not
corporate) / **Manrope** (body) / **IBM Plex Mono** (prices, seat counts,
the tape's cm readout — anything that reads like a measurement).

## Signature element

The **measuring-tape scroll indicator** (`components/MeasuringTapeProgress.tsx`)
replaces the generic top-of-page progress bar with tick marks and a
running centimeter readout — the one thing this page should be
remembered by. Everything else (stitched card borders, fabric ripple)
stays quieter by design.

## Run it

```bash
cd atelier-krou
npm install
npm run dev
# open http://localhost:3000
```

Requires Node 18.17+. No environment variables needed for this slice.

Drop a real photo at `public/images/hero-fabric.jpg` (delete the
`.README` placeholder) to see the fabric ripple effect properly — it
needs an actual textured image to look right.

## What's actually built vs. stubbed

**Built and working:**
- Hero with fabric-ripple canvas effect
- Courses grid with per-card stitched-border reveal + per-card `Course`
  JSON-LD
- Pattern library teaser section
- `Organization` schema sitewide, `FAQPage` schema on the homepage
- `lib/schema.ts` — reusable generators for `Course`, `Product`
  (patterns), `LocalBusiness`, `FAQPage`, ready to call from any page

**Stubbed / not built** (this is a prototype, not the full brief):
- Equipment guide, portfolio gallery, mentor bios, blog, reviews,
  contact/map sections
- `/locations/[slug]` geo landing pages (the `LocalBusiness` schema
  function is ready; the route isn't built)
- Real course/pattern data (currently hardcoded arrays in `page.tsx`)
- Scissors-cut page transitions, 3D garment preview

## What I'd extend first

1. **Wire real content** — move the `courses` array and pattern data
   into a CMS or a simple `content/*.json` + `generateStaticParams`,
   so non-engineers can add a course without touching code.
2. **Build `/locations/[slug]`** — the geo-SEO payoff of this whole
   architecture. Loop a `locations.ts` array through
   `localBusinessSchema()` + a per-city hero and course filter. This is
   the highest-leverage next step for the "dominate local search" goal.
3. **Dynamic sitemap** — `app/sitemap.ts` enumerating courses, patterns,
   and location pages; trivial once #1 and #2 exist.
4. **Real hero image + Lighthouse pass** — swap the placeholder,
   `next/image` it, check LCP; the ripple canvas should stay off the
   critical rendering path (it already mounts client-side only).
5. **Portfolio/before-after gallery** — likely the second-highest
   conversion section per the brief; a simple slider comparing pattern
   flat-lay to finished garment.

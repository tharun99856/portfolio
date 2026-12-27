# Portfolio redesign: one person, four tracks, deep-space look

Date: 2026-12-27
App: `apps/web-next` (Next.js 16.3.8, deployed to tharunrathod.me via Vercel from `main`)

## Problem

The site reads like four different people: founder pitches, PM teardowns, AI papers and
compilers all sit in one eight-box map. The CRT look (pixel font, channel bar, scanlines,
extruded headings, glowing numbers) feels like a game and is hard for recruiters to scan.

## Goals

- Each audience sees the side of Tharun that matters to them, with the matching résumé.
- Home explains who he is first, so the four sides read as one person.
- Clean, calm, premium deep-space look that recruiters can scan, with one signature
  element nobody can copy.
- Keep every piece of existing content (videos, screenshots, galleries, metrics, tables,
  certificates, PDFs, articles). Tighten copy that runs long without dropping facts.
- Keep every project URL and SEO signal working.

## Non-goals

- No new content invented. No Edcore user counts in new copy.
- The Archivist chat is removed from the UI (it does not work); its API route stays parked.
- No change to résumé PDFs (the Software Development résumé is stale; the Engineering
  track points to the CV instead).

## Information architecture

### Home `/` (single page)

1. **Background** (always at the top): name in a large serif, one line on who he is,
   real photo (undithered), a short background paragraph with the through-line (takes an
   idea from zero: works out the market, shapes the product, researches the hard part,
   ships the code), education line, email and LinkedIn.
2. **Four doors**, in priority order: Founder's Office · Product · AI Research ·
   Engineering. With no door open they are large cards, each with a one-line teaser.
   Opening one collapses them into a slim tab bar and shows that track's panel below.
   Clicking the open door again (or "Overview") closes it.
3. **Track panel**: headline + 2–3 line pitch for that reader, 3–6 proof cards (video
   preview or image + one-line summary, linking to the project page), relevant
   experience, the matching résumé as the primary button.
4. **Footer**: email, profiles, all résumés, articles link.

URL hash mirrors the open door: `/#founders-office`, `/#product`, `/#research`,
`/#engineering`. No hash means no door open. All four panels are server-rendered in the
HTML (crawlable); script shows one at a time. Without script, all panels show stacked.
Doors are an ARIA tablist (arrow keys, Home/End, Enter/Space).

### Track contents

Items may appear in more than one track. Project URLs stay canonical.

| Track | Accent | Proof | Experience | Résumé |
|---|---|---|---|---|
| Founder's Office | gold | Edcore, KALLU × IndoBevs, Bournvita reset, Maggi Customs, SurgeScope | Edcore (founder), R.K. IntelliServe | Founder's Office |
| Product | coral | Tata Neu teardown, Edit Journey, Food Delivery battle, Edcore, IHateApplying, PLG certificate | Edcore | Product Management |
| AI Research | violet | 4 papers, IITR Nexus, NIFTY-50 | IIT Roorkee (researcher) | AI Research |
| Engineering | cyan | Rune, Genome Commit, Canopy, IITR Nexus, SmartAsset, PHC Queue, TravelChecker, Wayfound | R.K. IntelliServe, Hiring Bazaar AI | CV |

Track definitions live in a new `lib/tracks.js` (slug, name, accent, teaser, headline,
pitch, item hrefs, experience companies, résumé). Copy stays in `lib/content.js` /
`lib/portfolio-data.js` as the single source of truth.

### Other routes

- `/[division]/[item]`: same URLs, restyled. Full media, gallery, metrics, tables and
  links kept. Back link goes to the item's first track (`/#track`).
- `/[division]` (`/flagship`, `/ai-ml`, `/systems`, `/product-studies`, `/research`,
  `/experience`): permanent redirect to the matching door. Removed from the sitemap.
- `/about`, `/contact`, `/articles`, `/articles/[slug]`, 404: kept, restyled.

## Visual system

- **Colour**: background `#05070d`; text starlight `#e9ecf5`; secondary `#9aa3b8`;
  hairline borders at ~12% white. No glow. One accent per track (gold, coral, violet,
  cyan) used on its door, its labels and a faint nebula behind its panel.
- **Type** (already installed, no new deps): Newsreader for headings with italic accents;
  Schibsted Grotesk for body; IBM Plex Mono for small labels only. Remove VT323 and
  Unbounded imports.
- **Cards**: thin outlined, slight lift on hover; video preview plays on hover on
  desktop, still poster on touch.
- **Numbers**: plain serif figures, no LCD styling.

### Signature: the sky

A full-viewport canvas behind everything:

- **Base layer: a private sky chart.** Real star positions precomputed offline for a
  private moment and place. Only unlabelled dots (x, y, magnitude) ship, as a static data
  file. The site, the repo, commits and docs never name the moment or the place. No
  planets, no horizon, no caption. The generator script and its inputs live outside the
  repo and are never committed.
- **Work layer: Tharun's work as stars.** Every project, paper, pitch and role is one
  slightly brighter star, placed in its track's region of the sky (items shared by two
  tracks sit between them), flagship builds brightest. Most items carry no date, so
  stars are not placed by year.
  Hover shows its name; click opens it. Opening a door draws faint lines joining that
  track's stars into its constellation, tinted with the track accent.
- Faint by design; never competes with text. Static frame under reduced motion.

### Motion (kept from the old site, rethemed)

- **Liquid lens** on major headings: the cursor blob reveals the heading as hollow,
  starlit outline letters (telescope lens). Desktop with fine pointer only.
- **Fly-into-card** view transition: a proof card grows into its project page; the
  return settles back. CRT brightness flash replaced by a soft warp blur.
- **Scroll reveals** (`[data-reveal]`) kept.
- **Smooth scroll** (Lenis) kept, lighter.
- Crossfade between tracks; soft fade on load.

### Removed

Boot screen, TV switch-off, channel static template, WebGL CRT background, scanline
overlay, OSD channel bar, dithering and phosphor scatter, pixel/extruded fonts, LCD
numbers, box map (`Constellation`), Archivist UI.

## Build order (each step viewable locally)

1. Tokens, fonts, layout shell, Home background, doors.
2. Four track panels with proof cards and video previews.
3. The sky (private base layer + work constellations).
4. Project pages.
5. About, Contact, Articles, 404, redirects, sitemap.
6. Verification.

## Verification

- `next build` and lint pass.
- Every item route from `generateStaticParams` renders.
- Old division URLs redirect to the right door; sitemap lists no division pages.
- Doors: hash deep links, back/forward, keyboard operation.
- Layout at 375px and desktop; reduced motion; no console errors.
- Search the built output and the diff for any trace of the private sky inputs.
- Nothing is pushed to `main` until Tharun approves.

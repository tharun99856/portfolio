# Space portfolio redesign: implementation plan

> Executed inline in this session (the user asked to go straight to building). Steps use
> checkbox syntax for tracking.

**Goal:** Turn the CRT portfolio into a calm deep-space site where Home explains who
Tharun is and four doors (Founder's Office · Product · AI Research · Engineering) swap a
track panel in place.

**Architecture:** Same Next.js app (`apps/web-next`). Content stays in `lib/content.js` and
`lib/portfolio-data.js`; a new `lib/tracks.js` groups items per audience. New UI lives in
`components/space/`; the kept effects (liquid lens, wire text, smooth scroll, fly types)
move there and are restyled; the rest of `components/crt/` is deleted. One rewritten
`app/globals.css`.

**Tech stack:** Next.js 16.3.8 (App Router, React 19.2 `ViewTransition`), plain CSS,
Lenis, @fontsource (Newsreader, Schibsted Grotesk, IBM Plex Mono).

## Global constraints

- Every existing item URL (`/[division]/[item]`) keeps working with the same content.
- No content removed: videos, galleries, metrics, tables, certificates, PDFs, articles.
- No Edcore user counts in new copy.
- The private sky: only unlabelled `[x, y, mag]` dots are committed. No date, place,
  caption, planets or horizon anywhere in the repo, commits, docs or page output. The
  generator and its inputs stay in the session scratchpad.
- No push to `main` without the user's go-ahead. Work happens on branch `redesign-space`.
- Reduced motion: no autoplay, no twinkle, no lens, no view-transition animation.

## File map

| File | Responsibility |
|---|---|
| `lib/tracks.js` (new) | `HOME` copy, `TRACKS` (slug, name, accent, teaser, headline, pitch, items, roles, resume), `trackItems(t)`, `trackRoles(t)`, `primaryTrack(href)` |
| `lib/sky-stars.js` (new, generated) | `export const STARS = [[x, y, mag], …]`, x/y in [-1, 1] |
| `components/space/Sky.jsx` (new) | Fixed canvas: private stars + work stars, constellation for the open track, hover label, click to open |
| `components/space/Doors.jsx` (new, client) | Door cards / tab bar, hash sync, keyboard tablist, sets `html[data-track]`, dispatches `track` event |
| `components/space/TrackPanel.jsx` (new) | One track: headline, pitch, proof cards, roles, résumé |
| `components/space/WorkCard.jsx` (new) | Proof card linking to an item with the fly transition |
| `components/space/Preview.jsx` (new, client) | Card media: poster, plays on hover with a fine pointer |
| `components/space/Video.jsx` (new, client) | Project page video: muted autoplay in view, controls under reduced motion |
| `components/space/Parts.jsx` (new) | `href`, `Keys`, `Tags`, `Media`, `Gallery`, `Crumbs`, `StepNav` |
| `components/space/Header.jsx`, `Footer.jsx` (new) | Slim nav, footer with email, profiles, résumés |
| `components/space/{LiquidLens,Wire,SmoothScroll}.jsx`, `fly.js` (moved) | Kept effects |
| `app/globals.css` (rewrite) | Tokens, type, layout, components, motion |
| `app/layout.tsx`, `app/template.tsx`, `app/page.tsx` | Shell, no channel static, new Home |
| `app/[division]/[item]/page.tsx` | Restyled project page, back to its track |
| `app/[division]/page.tsx` | Deleted; `next.config.ts` redirects to the doors |
| `app/about`, `app/contact`, `app/articles/**`, `app/not-found.tsx` | Restyled |
| `app/sitemap.ts` | Drop division pages |

## Tasks

### Task 1: Look, shell, Home background and doors
- [ ] Add `lib/tracks.js` with HOME and TRACKS (copy below in the file itself).
- [ ] Move kept effects into `components/space/`; write Header, Footer.
- [ ] Rewrite `layout.tsx` (fonts, Sky placeholder, header/footer, head script that sets
      `html[data-track]` from the hash before paint), empty `template.tsx`.
- [ ] Rewrite `globals.css` tokens, type, header, home background, doors.
- [ ] New `app/page.tsx`: background section + `Doors` with empty panels.
- [ ] Verify: `npm run build` passes; local page shows background and doors; doors
      update hash, back/forward works, arrow keys move between doors.
- [ ] Commit.

### Task 2: Track panels
- [ ] `TrackPanel`, `WorkCard`, `Preview`, `Parts`; CSS for panels and cards with
      per-track accent (`--accent`).
- [ ] Verify each `/#slug` shows the right items, roles and résumé; no-JS shows all four
      stacked; card video plays on hover only.
- [ ] Commit.

### Task 3: The sky
- [ ] Generate `lib/sky-stars.js` in the scratchpad (bright-star catalogue, zenith-centred
      stereographic projection, stars to magnitude 5.2, crop radius inside the horizon).
- [ ] `Sky.jsx`: draw stars (DPR-aware), slow twinkle at ≤30 fps, paused when hidden or
      reduced motion; work stars placed per track region; constellation lines and labels
      for the open track; hover label + click when the pointer is over empty background.
- [ ] Verify: grep repo, built output and git diff for the private inputs (must find none).
- [ ] Commit.

### Task 4: Project pages
- [ ] Restyle `[division]/[item]/page.tsx` with `Parts`, `Video`; related items = more
      from its primary track as WorkCards; back link to `/#track`.
- [ ] Warp transition: Home exit `warp-out` / item enter `warp-in` on `fly-in`, reverse on
      `fly-out`; origin from the clicked card.
- [ ] Verify all 26 item routes build; videos, galleries, tables, PDFs present.
- [ ] Commit.

### Task 5: About, Contact, Articles, 404, redirects, sitemap
- [ ] Restyle pages; remove DitherImage, AskKey, Bezel uses; delete unused `components/crt`.
- [ ] `next.config.ts` permanent redirects for the six division slugs; delete
      `app/[division]/page.tsx`; sitemap without division pages.
- [ ] Trim long copy in `lib/content.js` (HERO.description, ABOUT, CONTACT) keeping facts.
- [ ] Commit.

### Task 6: Verification
- [ ] `npm run build`, `npm run lint`.
- [ ] Browser: desktop + 375 px, keyboard doors, reduced motion, console clean, redirects.
- [ ] Privacy grep on repo, `.next` output and full branch diff.
- [ ] Report to the user; ask before pushing.

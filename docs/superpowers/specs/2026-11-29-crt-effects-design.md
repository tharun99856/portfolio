# CRT effects: liquid lens, fly-in zoom, phosphor scatter, tube switch-off

Date: 2026-11-29. App: `apps/web-next` (Next 16.3, React 19, App Router).

Four effects adapted from a "website effects" list into the existing CRT look. Each is independent and can ship alone. Object click momentum was considered and rejected (map boxes are links; throwing them fights clicks, touch scrolling and the cable layout).

## Shared rules

- `prefers-reduced-motion: reduce` turns every effect off (or to its instant end state). Content and links behave as before.
- Links stay real `<a href>`; crawlers and modifier clicks (new tab) are untouched.
- No new dependencies. View Transitions come from React's `ViewTransition` built into the App Router; the rest is CSS and plain JS.
- Each effect degrades to today's behaviour where the browser lacks the feature.

## 1. Liquid wire lens (headings)

- Targets: `.emboss` page titles (`h1` on hub, division, item, about, contact) and `.emboss-sm` section headings (`h2`).
- A liquid blob follows the cursor. Inside it the solid embossed letters are hidden and the cyan wireframe layer (stroke + mesh + offset back face) shows.
- Trail of 6 points; the head springs to the cursor, each point springs to the one before. Radii shrink along the trail (0.62em → 0.2em) with a slight time-based wobble, so a fast move stretches into drops and a stop pulls back into one round blob. Radii are in `em`, so the lens scales with the heading.
- Mechanism: `components/crt/LiquidLens.jsx`, one global pointer listener + rAF loop that only runs while the trail is moving or the page scrolls. For each `.wt.is-lens` element on screen it writes local coordinates as CSS vars (`--x0..5`, `--y0..5`). CSS masks: the wire layer shows the union of six soft radial gradients; the solid layer uses the inverse gradients with `mask-composite: intersect` (complement of the union).
- Off on devices without fine hover (`(hover: hover) and (pointer: fine)`). Reduced motion: single circle, no trail.
- Map box titles keep the existing whole-title wipe on hover/link (that switch is what shows the connections).
- Fix: the wire copy is drawn from `data-text` via pseudo-elements instead of real text, so each title appears once in the page text (today crawlers read "AI & MLAI & ML").

## 2. Fly into the box (division → item)

- Division page boxes (`Constellation variant="list"`) and the item page `<main>` share a view-transition name per item (`box-<division>-<item>`), using React `<ViewTransition share="fly" default="none">`. Clicking a box morphs it into the item page; navigating back (breadcrumb, browser Back) morphs the page back into its box.
- Box links carry `transitionTypes={['fly-in']}`; links back to the division carry `fly-out`. Root old/new snapshots get a depth move: on `fly-in` the old page scales up and fades past the viewer while the new one settles from slightly smaller; reversed on `fly-out`.
- Fixed layers (tube canvas, scanline overlay, OSD) get their own view-transition names with no animation, so only content moves and the morph stays under the scanlines.
- The template's channel-change animation is skipped when a view transition is driving the navigation (client `Template` reads a navigation-intent flag set by the click / popstate). Other navigations keep the channel change.
- Item → item links (related orbit, prev/next) are not named and keep the channel change.
- ~450ms. `::view-transition { pointer-events: none }`. Reduced motion: durations 0.

## 3. Phosphor scatter (home map → division)

- Plain left click (or Enter) on a hub box: the dithered portrait breaks into its pixels and they stream along that box's cable into the box, turning cyan; the box flashes on arrival; then `router.push`.
- Mechanism: `components/crt/phosphor.js` exports `scatter({ canvas, rect, target, control })` → Promise. It reads the dither canvas pixels (non-black, stride 2: ~20–25k particles), draws them on one fixed, DPR-aware overlay canvas (below the scanline overlay), hides the real dither canvas, and animates each particle along a quadratic curve from its pixel to the box using the spoke's control point. Pixels nearest the box leave first (0–280ms stagger), flight ~380ms with ease-in, colour lerps to cyan, size shrinks.
- Navigation at ~650ms; a second click navigates immediately.
- Skipped (plain navigation) when: reduced motion, modifier/middle click, portrait not loaded, portrait or box not on screen.

## 4. Tube switch-off (scroll)

- `.monitor .tube` (item media) and `.dither` portraits collapse as they leave the top of the viewport: the picture squashes into a bright horizontal line, then a dot, then off; reverse when scrolling back. Only the picture moves, not the bezel.
- CSS scroll-driven animation: `animation-timeline: view()` over the exit range, inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`.

## Testing

No test runner in the project. Each piece is checked in the dev preview (Chromium): desktop and phone widths, reduced motion on/off, feature fallbacks forced off. Then `npm run build` and `npm run lint`. Safari/Firefox need a manual pass after deploy.

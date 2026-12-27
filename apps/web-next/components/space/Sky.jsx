'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { STARS } from '@/lib/sky-stars';
import { TRACKS, shortTitle, tracksOf, primaryTrack } from '@/lib/tracks';
import { ITEMS } from '@/lib/records';

// The sky behind every page. Two layers:
//  1. A real star field (precomputed dots: x, y in [-1, 1], magnitude, temperature).
//  2. Tharun's work as slightly brighter stars with small diffraction spikes, each
//     track in its own region. When a door is open (html[data-track]) its stars join
//     into a constellation in the track's colour. On an item page, that item's star
//     is ringed and its track's constellation shows.
// Faint by design. Static under reduced motion; sleeps when the tab is hidden.

const FPS = 30;
const REGIONS = {
  'founders-office': [0.07, 0.10, 0.40, 0.44],
  product: [0.60, 0.10, 0.93, 0.44],
  research: [0.60, 0.58, 0.93, 0.90],
  engineering: [0.07, 0.58, 0.40, 0.90]
};
// items shared by two tracks sit on the seam between them
const SEAMS = { 'founders-office+product': [0.5, 0.17], 'engineering+research': [0.5, 0.82] };

const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rand = (seed) => { let a = seed; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// surface temperature (hundreds of kelvin) to a soft star tint
const tint = (t) => {
  if (!t) return [233, 236, 245];
  if (t >= 150) return [196, 212, 255];
  if (t >= 85) return [222, 230, 255];
  if (t >= 65) return [244, 244, 250];
  if (t >= 52) return [255, 244, 226];
  if (t >= 40) return [255, 222, 186];
  return [255, 198, 160];
};
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];

// Work stars: fixed positions (fractions of the viewport), placed once.
function layoutWork() {
  const placed = [];
  const all = ITEMS.filter((it) => tracksOf(it.href).length && it.kind !== 'role');
  for (const it of all) {
    const ts = tracksOf(it.href).map((t) => t.slug).sort();
    const r = rand(hash(it.href));
    let x, y;
    const seam = ts.length > 1 && SEAMS[ts.join('+')];
    if (seam) { x = seam[0] + (r() - 0.5) * 0.04; y = seam[1] + (r() - 0.5) * 0.04; }
    else {
      const [x0, y0, x1, y1] = REGIONS[ts[0]];
      let best = null, bestD = -1;
      for (let k = 0; k < 24; k++) { // keep stars apart: best of 24 tries
        const cx = x0 + r() * (x1 - x0), cy = y0 + r() * (y1 - y0);
        const d = placed.reduce((m, p) => Math.min(m, Math.hypot(p.x - cx, (p.y - cy) * 0.6)), 1);
        if (d > bestD) { bestD = d; best = [cx, cy]; }
      }
      [x, y] = best;
    }
    placed.push({ href: it.href, title: shortTitle(it), tracks: ts, x, y, big: it.division === 'flagship', tw: r() * Math.PI * 2 });
  }
  return placed;
}

// A constellation: an open path through the track's stars, ordered by angle around
// their centre and started after the widest gap, so the path never crosses itself.
function pathFor(slug, work) {
  const pts = work.filter((w) => w.tracks.includes(slug));
  if (pts.length < 2) return pts;
  const cx = pts.reduce((s, p) => s + p.x, 0) / pts.length, cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
  const sorted = pts.map((p) => ({ p, a: Math.atan2(p.y - cy, p.x - cx) })).sort((a, b) => a.a - b.a);
  let gap = -1, at = 0;
  sorted.forEach((s, i) => { const n = sorted[(i + 1) % sorted.length]; const g = ((n.a - s.a) + Math.PI * 2) % (Math.PI * 2); if (g > gap) { gap = g; at = (i + 1) % sorted.length; } });
  return [...sorted.slice(at), ...sorted.slice(0, at)].map((s) => s.p);
}

const BLOCK = 'a,button,input,textarea,select,p,h1,h2,h3,h4,li,dt,dd,img,video,figure,label,.card,.door,.frame,.btn,nav,table';

export default function Sky() {
  const canvas = useRef(null);
  const tip = useRef(null);
  const path = usePathname();
  const router = useRouter();
  const state = useRef({ track: '', focus: null, draw: null });

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const work = layoutWork();
    const paths = Object.fromEntries(TRACKS.map((t) => [t.slug, pathFor(t.slug, work)]));
    const accents = Object.fromEntries(TRACKS.map((t) => [t.slug, hex(t.accent)]));
    const bright = STARS.map((s, i) => ({ s, i })).filter(({ s }) => s[2] < 3.4);
    let W = 0, H = 0, dpr = 1, scale = 1, field = null;
    let hover = null, raf = 0, last = 0, reveal = 1, revealFrom = 0;
    const PAR = 0.035; // parallax: the sky drifts at a fraction of the scroll

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = `${W}px`; cv.style.height = `${H}px`;
      scale = Math.hypot(W, H) / 2 * 1.08;
      // faint stars are drawn once into a taller layer; scrolling only slides it
      const extra = Math.round(H * 0.6);
      field = document.createElement('canvas');
      field.width = cv.width; field.height = Math.round((H + extra) * dpr);
      const f = field.getContext('2d');
      f.scale(dpr, dpr);
      for (const s of STARS) {
        if (s[2] < 3.4) continue;
        const x = W / 2 + s[0] * scale, y = H / 2 + s[1] * scale + extra / 2;
        if (x < -4 || x > W + 4 || y < -4 || y > H + extra + 4) continue;
        const [r, g, b] = tint(s[3]);
        const a = Math.max(0.14, Math.min(0.7, 0.2 + (5.6 - s[2]) * 0.17));
        f.fillStyle = `rgba(${r},${g},${b},${a})`;
        f.beginPath(); f.arc(x, y, Math.max(0.45, (5.8 - s[2]) * 0.3), 0, Math.PI * 2); f.fill();
      }
      field.extra = extra;
    };

    const spikes = (x, y, len, a, rgb) => {
      ctx.strokeStyle = `rgba(${rgb},${a * 0.55})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x + len, y); ctx.moveTo(x, y - len); ctx.lineTo(x, y + len); ctx.stroke();
    };

    const draw = (now) => {
      const t = now / 1000;
      const shift = Math.min(window.scrollY * PAR, field.extra / 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(field, 0, -field.extra / 2 - shift, W, field.height / dpr);

      // bright natural stars twinkle
      for (const { s, i } of bright) {
        const x = W / 2 + s[0] * scale, y = H / 2 + s[1] * scale - shift;
        if (x < -6 || x > W + 6 || y < -6 || y > H + 6) continue;
        const [r, g, b] = tint(s[3]);
        const tw = reduced ? 1 : 0.82 + 0.18 * Math.sin(t * (0.6 + (i % 7) * 0.13) + i);
        const a = Math.min(0.95, 0.45 + (3.4 - s[2]) * 0.16) * tw;
        const rad = Math.max(0.9, (5.8 - s[2]) * 0.34);
        const glow = ctx.createRadialGradient(x, y, 0, x, y, rad * 3.2);
        glow.addColorStop(0, `rgba(${r},${g},${b},${a * 0.35})`); glow.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, rad * 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(${r},${g},${b},${a})`; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      }

      const { track, focus } = state.current;
      const show = track || (focus && focus.track) || '';
      const k = reduced ? 1 : Math.min(1, (now - revealFrom) / 1100);
      reveal = 1 - Math.pow(1 - k, 3);

      // constellation lines, drawn in as the door opens
      if (show && paths[show]) {
        const rgb = accents[show].join(',');
        const pts = paths[show].map((p) => [p.x * W, p.y * H - shift * 0.6]);
        const segs = pts.length - 1;
        const upto = reveal * segs;
        ctx.strokeStyle = `rgba(${rgb},${track ? 0.38 : 0.22})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (let i = 0; i < segs && i < upto; i++) {
          const f = Math.min(1, upto - i);
          const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
          ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f);
        }
        ctx.stroke();
      }

      // work stars
      for (const w of work) {
        const x = w.x * W, y = w.y * H - shift * 0.6;
        const on = show && w.tracks.includes(show);
        const rgb = on ? accents[show].join(',') : '233,236,245';
        const tw = reduced ? 1 : 0.88 + 0.12 * Math.sin(t * 0.9 + w.tw);
        const a = (on ? 0.95 : 0.5) * tw * (hover === w ? 1.25 : 1);
        const rad = (w.big ? 1.9 : 1.4) * (on ? 1.15 : 1);
        const glow = ctx.createRadialGradient(x, y, 0, x, y, rad * 5);
        glow.addColorStop(0, `rgba(${rgb},${a * 0.32})`); glow.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, rad * 5, 0, Math.PI * 2); ctx.fill();
        spikes(x, y, rad * (w.big ? 4.2 : 3.2), a, rgb);
        ctx.fillStyle = `rgba(${rgb},${Math.min(1, a)})`; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
        if (focus && focus.href === w.href) {
          ctx.strokeStyle = `rgba(${rgb},0.6)`; ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.arc(x, y, 9 + (reduced ? 0 : Math.sin(t * 1.6) * 1.2), 0, Math.PI * 2); ctx.stroke();
        }
      }
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 1000 / FPS) return;
      last = now;
      draw(now);
    };
    const kick = () => { if (reduced) draw(performance.now()); };

    const onTrack = (e) => {
      state.current.track = e.detail || '';
      revealFrom = performance.now();
      kick();
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduced) raf = requestAnimationFrame(loop); };

    // hover a work star over empty background to see its name; click to open it
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onMove = (e) => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const blocked = el && el.closest(BLOCK);
      const shift = Math.min(window.scrollY * PAR, (field?.extra || 0) / 2) * 0.6;
      let near = null, nd = 16;
      if (!blocked) for (const w of work) { const d = Math.hypot(w.x * W - e.clientX, w.y * H - shift - e.clientY); if (d < nd) { nd = d; near = w; } }
      if (near !== hover) {
        hover = near;
        document.documentElement.classList.toggle('sky-hover', !!near);
        const el2 = tip.current;
        if (near) { el2.textContent = near.title; el2.style.transform = `translate(${Math.round(near.x * W + 14)}px, ${Math.round(near.y * H - shift - 10)}px)`; el2.dataset.on = '1'; }
        else el2.dataset.on = '';
        kick();
      }
    };
    const onClick = (e) => { if (hover && !(e.target.closest && e.target.closest(BLOCK))) router.push(hover.href); };

    state.current.draw = () => { revealFrom = performance.now(); kick(); };
    state.current.track = document.documentElement.dataset.track || '';
    size();
    if (reduced) draw(performance.now()); else raf = requestAnimationFrame(loop);
    const onResize = () => { size(); kick(); };
    window.addEventListener('resize', onResize);
    window.addEventListener('track', onTrack);
    window.addEventListener('scroll', kick, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    if (fine) { window.addEventListener('pointermove', onMove, { passive: true }); window.addEventListener('click', onClick); }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('track', onTrack);
      window.removeEventListener('scroll', kick);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('click', onClick);
      document.documentElement.classList.remove('sky-hover');
    };
  }, [router]);

  // on an item page, ring its star and show its track's constellation
  useEffect(() => {
    const t = primaryTrack(path);
    state.current.focus = t ? { href: path, track: t.slug } : null;
    if (path !== '/') state.current.track = '';
    state.current.draw?.();
  }, [path]);

  return (
    <>
      <canvas ref={canvas} className="sky" aria-hidden="true" />
      <div ref={tip} className="sky-tip" aria-hidden="true" />
    </>
  );
}

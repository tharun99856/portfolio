'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

// A liquid blob that follows the cursor across embossed headings (<Wire lens>).
// Inside the blob the solid letters are masked away and the wireframe twin
// shows. The blob is six soft circles on springs: the head chases the cursor
// and each circle chases the one before, so a quick move pulls out a tail of
// drops and a stop lets them run back together. Masks are written as CSS
// variables only on headings the blob is touching, and the loop sleeps when
// nothing is moving.

const N = 6;
const SIZES = [1, 0.8, 0.68, 0.56, 0.45, 0.34];
const FOLLOW = 0.3;
const OFF = -99999;

export default function LiquidLens() {
  const path = usePathname();
  const api = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    root.classList.add('lens-on');

    const pts = Array.from({ length: N }, () => ({ x: OFF, y: OFF }));
    const mouse = { x: OFF, y: OFF };
    let present = 0, target = 0;
    let els = [];
    let raf = 0, running = false;

    const collect = () => {
      els.forEach((e) => clear(e));
      els = [...document.querySelectorAll('.wt.is-lens')].map((el) => {
        const solid = el.querySelector('.wt-solid');
        const cs = getComputedStyle(solid);
        return {
          el, solid, wire: el.querySelector('.wt-wire'),
          fs: parseFloat(getComputedStyle(el).fontSize) || 32,
          pl: parseFloat(cs.paddingLeft) || 0, pt: parseFloat(cs.paddingTop) || 0,
          on: false
        };
      });
    };

    function clear(e) {
      if (!e.on) return;
      e.el.style.removeProperty('--lens-show');
      e.el.style.removeProperty('--lens-hide');
      e.on = false;
    }

    const circles = (r, x, y, inner, outer, dx, dy) => pts
      .map((p, i) => `radial-gradient(circle ${Math.max(0.5, r[i]).toFixed(1)}px at ${(p.x - x + dx).toFixed(1)}px ${(p.y - y + dy).toFixed(1)}px, ${inner} 66%, ${outer})`)
      .join(',');

    const frame = (now) => {
      const t = now / 1000;
      present += (target - present) * (reduced ? 1 : 0.14);
      let moving = Math.abs(target - present) > 0.01;
      const k = reduced ? 1 : FOLLOW;
      for (let i = 0; i < N; i++) {
        const lead = i === 0 ? mouse : pts[i - 1];
        const p = pts[i];
        if (p.x === OFF) { p.x = lead.x; p.y = lead.y; }
        p.x += (lead.x - p.x) * (i === 0 ? Math.min(1, k * 1.3) : k);
        p.y += (lead.y - p.y) * (i === 0 ? Math.min(1, k * 1.3) : k);
        if (Math.abs(lead.x - p.x) + Math.abs(lead.y - p.y) > 0.4) moving = true;
      }

      let touching = false;
      for (const e of els) {
        const rect = e.el.getBoundingClientRect();
        const base = Math.max(e.fs * 0.62, 34) * present;
        const reach = base * 1.1;
        let hit = false;
        for (const p of pts) {
          if (p.x > rect.left - reach && p.x < rect.right + reach && p.y > rect.top - reach && p.y < rect.bottom + reach) { hit = true; break; }
        }
        if (!hit || base < 0.5) { clear(e); continue; }
        touching = true;
        const r = SIZES.map((s, i) => base * s * (reduced ? 1 : 1 + 0.07 * Math.sin(t * 4.2 + i * 1.7)));
        e.el.style.setProperty('--lens-show', circles(r, rect.left, rect.top, '#000', 'transparent', 0, 0));
        e.el.style.setProperty('--lens-hide', circles(r, rect.left, rect.top, 'transparent', '#000', e.pl, e.pt));
        e.on = true;
      }

      // keep breathing while the blob sits on a heading; otherwise sleep once settled
      if (moving || (touching && !reduced)) raf = requestAnimationFrame(frame);
      else running = false;
    };

    const kick = () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } };
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; target = 1; kick(); };
    const onLeave = () => { target = 0; kick(); };
    const onResize = () => { collect(); kick(); };

    collect();
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', onResize);
    api.current = { collect, kick };

    return () => {
      cancelAnimationFrame(raf);
      els.forEach((e) => clear(e));
      root.classList.remove('lens-on');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', onResize);
      api.current = null;
    };
  }, []);

  // new page, new headings
  useEffect(() => {
    if (!api.current) return;
    api.current.collect();
    document.fonts?.ready.then(() => api.current?.collect());
    api.current.kick();
  }, [path]);

  return null;
}

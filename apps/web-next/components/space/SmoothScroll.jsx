'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

// A light inertial scroll (Lenis), so the page drifts rather than snaps, plus
// slow reveals: anything marked [data-reveal] fades and rises into view the
// first time it enters the screen. Both are off under reduced motion.
export default function SmoothScroll() {
  const lenis = useRef(null);
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({ duration: 1.05, easing: (t) => 1 - Math.pow(1 - t, 3), smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.2 });
    lenis.current = l;
    window.__lenis = l;
    let raf = 0;
    const loop = (t) => { l.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); l.destroy(); lenis.current = null; window.__lenis = null; };
  }, []);

  useEffect(() => {
    // A hash on arrival (a door link) is handled by the doors; only reset on real page changes.
    if (!window.location.hash) lenis.current?.scrollTo(0, { immediate: true });
    const els = [...document.querySelectorAll('[data-reveal]:not(.is-in)')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach((el) => el.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  return null;
}

/** Scroll to an element, through Lenis when it is running. */
export function scrollToEl(el, offset = -72) {
  if (!el) return;
  const l = typeof window !== 'undefined' ? window.__lenis : null;
  if (l) l.scrollTo(el, { offset, duration: 1.1 });
  else {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: reduced ? 'auto' : 'smooth' });
  }
}

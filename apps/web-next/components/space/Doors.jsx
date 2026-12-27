'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { scrollToEl } from './SmoothScroll';

// The four doors. With none open they are large cards; opening one shrinks them
// into a sticky bar and shows that track's panel (rendered on the server, shown by
// CSS from html[data-track]). The URL hash mirrors the open door, so a door can be
// linked, and back/forward step through doors. The head script in layout.tsx sets
// html[data-track] from the hash before first paint, so a linked door never flashes.

const hashNow = () => {
  try { return decodeURIComponent(window.location.hash.slice(1)); } catch { return ''; }
};
// The hash is the source of truth: back/forward, a typed hash and our own pushState
// (announced with a 'doors' event) all flow through this subscription.
const subscribe = (cb) => {
  window.addEventListener('popstate', cb);
  window.addEventListener('hashchange', cb);
  window.addEventListener('doors', cb);
  return () => {
    window.removeEventListener('popstate', cb);
    window.removeEventListener('hashchange', cb);
    window.removeEventListener('doors', cb);
  };
};

export default function Doors({ tracks }) {
  const slugs = tracks.map((t) => t.slug);
  const hash = useSyncExternalStore(subscribe, hashNow, () => '');
  const open = slugs.includes(hash) ? hash : '';
  const bar = useRef(null);
  const list = useRef(null);
  const btns = useRef({});

  // tell the page (CSS) and the sky which door is open
  useEffect(() => {
    const root = document.documentElement;
    if (open) root.dataset.track = open; else delete root.dataset.track;
    window.dispatchEvent(new CustomEvent('track', { detail: open }));
  }, [open]);

  // on narrow screens the bar scrolls sideways: keep the open door in view
  useEffect(() => {
    const b = open && btns.current[open], l = list.current;
    if (!b || !l || l.scrollWidth <= l.clientWidth) return;
    l.scrollTo({ left: Math.max(0, b.offsetLeft - (l.clientWidth - b.offsetWidth) / 2), behavior: 'smooth' });
  }, [open]);

  const choose = (slug) => {
    const next = slug === open ? '' : slug;
    const url = next ? `#${next}` : window.location.pathname + window.location.search;
    window.history.pushState(window.history.state, '', url);
    window.dispatchEvent(new Event('doors'));
    // let the panel render, then bring the bar to the top so the track starts in view
    requestAnimationFrame(() => scrollToEl(next ? document.getElementById(next) : bar.current, next ? -96 : -120));
  };

  const onKey = (e, i) => {
    const n = tracks.length;
    let j = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + n) % n;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = n - 1;
    if (j === null) return;
    e.preventDefault();
    btns.current[tracks[j].slug]?.focus();
  };

  const focusable = open || slugs[0];

  return (
    <div className={`doors${open ? ' is-open' : ''}`} ref={bar}>
      <div className="wrap doors-in">
        <button type="button" className="doors-back" onClick={() => choose(open)} hidden={!open}>
          <span aria-hidden="true">←</span> Overview
        </button>
        <div className="doors-list" ref={list} role="tablist" aria-label="What are you here for?">
          {tracks.map((t, i) => (
            <button
              key={t.slug}
              ref={(el) => { btns.current[t.slug] = el; }}
              type="button"
              role="tab"
              id={`door-${t.slug}`}
              aria-selected={open === t.slug}
              aria-controls={t.slug}
              tabIndex={focusable === t.slug ? 0 : -1}
              className={`door${open === t.slug ? ' is-active' : ''}`}
              style={{ '--accent': t.accent }}
              onClick={() => choose(t.slug)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="door-num" aria-hidden="true">0{i + 1}</span>
              <span className="door-name">{t.name}</span>
              <span className="door-teaser">{t.teaser}</span>
              <span className="door-go" aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

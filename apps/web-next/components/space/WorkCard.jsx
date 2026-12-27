'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { FLY_IN } from './fly';

const enc = (s) => (s.includes('%') ? s : encodeURI(s));
const fine = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Remember where the card sits, so the warp into its page starts from it.
const aim = (e) => {
  const main = e.currentTarget.closest('main');
  if (!main) return;
  const m = main.getBoundingClientRect(), b = e.currentTarget.getBoundingClientRect();
  document.documentElement.style.setProperty('--fly-origin', `${Math.round(b.left + b.width / 2 - m.left)}px ${Math.round(b.top + b.height / 2 - m.top)}px`);
};

// A proof card: media (recording plays on hover with a mouse), title, one line,
// and a small label. Opens the item page with the warp transition.
export default function WorkCard({ href, title, blurb, kicker, media, plate }) {
  const vid = useRef(null);
  const play = () => { if (vid.current && fine()) { vid.current.preload = 'auto'; vid.current.play().catch(() => {}); } };
  const stop = () => { if (vid.current) vid.current.pause(); };

  return (
    <Link href={href} transitionTypes={FLY_IN} className="card" onClick={aim} onPointerEnter={play} onPointerLeave={stop} onFocus={play} onBlur={stop}>
      <div className="card-media">
        {media?.type === 'video' ? (
          <video ref={vid} src={enc(media.src)} poster={media.poster ? enc(media.poster) : undefined} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        ) : media?.type === 'image' ? (
          <img src={enc(media.src)} alt="" loading="lazy" decoding="async" style={media.fit ? { objectFit: media.fit } : undefined} />
        ) : plate}
      </div>
      <div className="card-body">
        {kicker && <p className="card-kicker">{kicker}</p>}
        <h3 className="card-title">{title}</h3>
        <p className="card-blurb">{blurb}</p>
        <span className="card-go" aria-hidden="true">Open <span>→</span></span>
      </div>
    </Link>
  );
}

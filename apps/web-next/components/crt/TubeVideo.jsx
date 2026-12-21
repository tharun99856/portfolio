'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const REDUCED = '(prefers-reduced-motion: reduce)';
const watchReduced = (cb) => {
  const m = window.matchMedia(REDUCED);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

// A project recording shown on a small CRT. Plays muted while on screen,
// pauses when scrolled away, and shows "NO SIGNAL" static until it starts.
// With reduced motion it never autoplays, so there is no static: the poster
// frame and native controls are left to the viewer.
export default function TubeVideo({ src, title, poster, ratio }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const reduced = useSyncExternalStore(watchReduced, () => window.matchMedia(REDUCED).matches, () => false);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    }, { threshold: 0.45 });
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <div className={`tube ${playing || reduced ? 'is-live' : ''}`}>
      <video
        ref={ref}
        src={encodeURI(src)}
        poster={poster ? encodeURI(poster) : undefined}
        // Recordings keep their own shape instead of being cropped to the tube.
        style={ratio ? { aspectRatio: ratio, objectFit: 'contain' } : undefined}
        muted loop playsInline preload="none"
        controls={reduced}
        onPlaying={() => setPlaying(true)}
        aria-label={`Screen recording of ${title}`}
      />
      <div className="tube-static" aria-hidden="true"><span>NO SIGNAL</span></div>
      <div className="tube-glass" aria-hidden="true" />
    </div>
  );
}

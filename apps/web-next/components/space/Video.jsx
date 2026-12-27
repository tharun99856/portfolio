'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';

const REDUCED = '(prefers-reduced-motion: reduce)';
const watchReduced = (cb) => {
  const m = window.matchMedia(REDUCED);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

// A project recording on its project page. Plays muted while on screen and pauses
// when scrolled away. With reduced motion it never autoplays: the poster and the
// native controls are left to the viewer.
export default function Video({ src, title, poster, ratio }) {
  const ref = useRef(null);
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
    <video
      ref={ref}
      className="media-video"
      src={encodeURI(src)}
      poster={poster ? encodeURI(poster) : undefined}
      style={ratio ? { aspectRatio: ratio } : undefined}
      muted loop playsInline preload="none"
      controls={reduced}
      aria-label={`Screen recording of ${title}`}
    />
  );
}

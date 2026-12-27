// A small star chart drawn from an item's own URL, for cards that have no
// screenshot or recording: every item gets its own constellation, always the same.

const seed = (s) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
};
const rng = (a) => () => {
  a |= 0; a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const r1 = (v) => Math.round(v * 10) / 10;

export function chart(key, n = 6) {
  const r = rng(seed(key));
  const stars = Array.from({ length: n }, (_, i) => ({
    x: 18 + (i / (n - 1)) * 124 + (r() - 0.5) * 18,
    y: 20 + r() * 60,
    s: 0.9 + r() * 1.8
  }));
  // a path through the stars, plus one branch, reads like a constellation
  const lines = stars.slice(1).map((p, i) => [stars[i], p]);
  const b = 1 + Math.floor(r() * (n - 2));
  const tip = { x: stars[b].x + (r() - 0.5) * 30, y: stars[b].y > 50 ? stars[b].y - 26 : stars[b].y + 26, s: 1.1 };
  lines.push([stars[b], tip]);
  // background dust
  const dust = Array.from({ length: 28 }, () => ({ x: r() * 160, y: r() * 100, s: 0.25 + r() * 0.5, o: 0.2 + r() * 0.5 }));
  const round = (p) => ({ ...p, x: r1(p.x), y: r1(p.y), s: r1(p.s), ...(p.o ? { o: r1(p.o) } : {}) });
  return { stars: [...stars, tip].map(round), lines: lines.map(([a, b]) => [round(a), round(b)]), dust: dust.map(round) };
}

export default function Plate({ id, label }) {
  const { stars, lines, dust } = chart(id);
  return (
    <div className="plate" aria-hidden="true">
      <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">
        {dust.map((d, i) => <circle key={`d${i}`} cx={d.x} cy={d.y} r={d.s} fill="#e9ecf5" opacity={d.o} />)}
        {lines.map(([a, b], i) => <line key={`l${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.5" />)}
        {stars.map((s, i) => <circle key={`s${i}`} cx={s.x} cy={s.y} r={s.s} fill="currentColor" />)}
      </svg>
      {label && <span className="plate-label">{label}</span>}
    </div>
  );
}

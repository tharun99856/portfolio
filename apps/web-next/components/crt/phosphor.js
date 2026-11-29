// Phosphor scatter: the dithered portrait breaks into its own pixels, which
// stream along a cable (a quadratic curve) into a box. Drawn on one temporary,
// low-resolution canvas whose cells line up with the dither pixels, so the first
// frame looks exactly like the portrait and the flight keeps the chunky look.
// Resolves when it is time to change page; the overlay removes itself shortly
// after.

const CYAN = [99, 231, 255];
const SPREAD = 240; // ms: pixels facing the box leave first, the far side last
const FLIGHT = 320; // ms per pixel, plus up to 60ms of jitter
const NAVIGATE_AT = 640; // ms
const LINGER = 120; // ms the overlay stays after navigation starts

export function scatter({ canvas, target, control }) {
  const cw = canvas.width, ch = canvas.height;
  const src = canvas.getContext('2d').getImageData(0, 0, cw, ch).data;
  const fig = canvas.getBoundingClientRect();
  // the dither canvas is drawn with object-fit: cover
  const cell = Math.max(fig.width / cw, fig.height / ch);
  const ox = fig.left + (fig.width - cw * cell) / 2;
  const oy = fig.top + (fig.height - ch * cell) / 2;

  // overlay grid aligned to the portrait's pixel grid
  const shiftX = Math.ceil(ox / cell), shiftY = Math.ceil(oy / cell);
  const cols = Math.ceil(window.innerWidth / cell) + 2, rows = Math.ceil(window.innerHeight / cell) + 2;
  const layer = document.createElement('canvas');
  layer.width = cols; layer.height = rows;
  layer.className = 'phosphor-layer';
  layer.setAttribute('aria-hidden', 'true');
  Object.assign(layer.style, {
    left: `${ox - shiftX * cell}px`, top: `${oy - shiftY * cell}px`,
    width: `${cols * cell}px`, height: `${rows * cell}px`
  });

  const tr = target.getBoundingClientRect();
  const tcx = tr.left + tr.width / 2, tcy = tr.top + tr.height / 2;
  const scx = fig.left + fig.width / 2, scy = fig.top + fig.height / 2;
  const dx = tcx - scx, dy = tcy - scy, dl = Math.hypot(dx, dy) || 1;
  const ux = dx / dl, uy = dy / dl;
  const reach = (Math.abs(ux) * fig.width + Math.abs(uy) * fig.height) / 2 || 1;

  // one particle per visible, non-black dither pixel
  const n0 = cw * ch;
  const sx = new Float32Array(n0), sy = new Float32Array(n0), cx = new Float32Array(n0), cy = new Float32Array(n0);
  const ex = new Float32Array(n0), ey = new Float32Array(n0), delay = new Float32Array(n0), dur = new Float32Array(n0);
  const rgb = new Uint8Array(n0 * 3);
  let n = 0;
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const i = (y * cw + x) * 4;
      if (src[i] + src[i + 1] + src[i + 2] < 48) continue;
      const px = ox + (x + 0.5) * cell, py = oy + (y + 0.5) * cell;
      if (px < fig.left || px > fig.right || py < fig.top || py > fig.bottom) continue;
      sx[n] = px; sy[n] = py;
      // the bundle starts wide and narrows into the cable
      cx[n] = control.x + (px - scx) * 0.35; cy[n] = control.y + (py - scy) * 0.35;
      ex[n] = tcx + (Math.random() - 0.5) * tr.width * 0.55;
      ey[n] = tcy + (Math.random() - 0.5) * tr.height * 0.45;
      const facing = ((px - scx) * ux + (py - scy) * uy) / reach; // -1 far side … 1 facing the box
      delay[n] = (1 - (facing + 1) / 2) * SPREAD + Math.random() * 40;
      dur[n] = FLIGHT + Math.random() * 60;
      rgb[n * 3] = src[i]; rgb[n * 3 + 1] = src[i + 1]; rgb[n * 3 + 2] = src[i + 2];
      n++;
    }
  }

  const ctx = layer.getContext('2d');
  const img = ctx.createImageData(cols, rows);
  const buf = new Uint32Array(img.data.buffer);
  const baseX = ox - shiftX * cell, baseY = oy - shiftY * cell;
  const fig$ = canvas.closest('.dither');

  let start = 0, raf = 0;
  const draw = (now) => {
    if (!start) start = now;
    const el = now - start;
    buf.fill(0);
    for (let i = 0; i < n; i++) {
      let t = (el - delay[i]) / dur[i];
      if (t >= 1) continue; // landed
      if (t < 0) t = 0;
      const e = t * t * (1.6 - 0.6 * t); // ease in: slow peel, fast pull down the cable
      const u = 1 - e;
      const x = u * u * sx[i] + 2 * u * e * cx[i] + e * e * ex[i];
      const y = u * u * sy[i] + 2 * u * e * cy[i] + e * e * ey[i];
      const c = Math.floor((x - baseX) / cell), r = Math.floor((y - baseY) / cell);
      if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
      const k = Math.min(1, t * 1.8);
      const R = rgb[i * 3] + (CYAN[0] - rgb[i * 3]) * k;
      const G = rgb[i * 3 + 1] + (CYAN[1] - rgb[i * 3 + 1]) * k;
      const B = rgb[i * 3 + 2] + (CYAN[2] - rgb[i * 3 + 2]) * k;
      buf[r * cols + c] = (255 << 24) | (B << 16) | (G << 8) | R; // little-endian RGBA
    }
    ctx.putImageData(img, 0, 0);
    raf = requestAnimationFrame(draw);
  };

  document.body.appendChild(layer);
  draw(performance.now());
  fig$?.classList.add('is-scattered');
  target.classList.add('is-charging');

  let done = false;
  const cleanup = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    layer.remove();
    fig$?.classList.remove('is-scattered');
    target.classList.remove('is-charging');
  };

  const ready = new Promise((resolve) => {
    setTimeout(() => {
      resolve();
      setTimeout(cleanup, LINGER);
    }, NAVIGATE_AT);
  });
  return { ready, cancel: cleanup };
}

// Point clouds the world can take. Each fills `out` (count × xyz) in a box about 2 units
// across, centred on the origin. Deterministic, so the world is the same on every visit.

export type Shape = "mind" | "lattice" | "terrain" | "bars" | "knot" | "helix" | "glyph" | "portal";

export function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

/** A sphere with folds, like a brain seen as data. */
function mind(out: Float32Array, n: number, r: () => number) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    const fold = 1 + 0.06 * Math.sin(th * 3 + y * 9) + (r() - 0.5) * 0.05;
    out[i * 3] = Math.cos(th) * rad * fold;
    out[i * 3 + 1] = y * fold;
    out[i * 3 + 2] = Math.sin(th) * rad * fold;
  }
}

/** A cube of grid lines: structure, architecture. */
function lattice(out: Float32Array, n: number, r: () => number) {
  const k = 5;
  const half = 0.85;
  const at = (j: number) => -half + (j / (k - 1)) * half * 2;
  for (let i = 0; i < n; i++) {
    const axis = i % 3;
    const a = at(Math.floor(r() * k));
    const b = at(Math.floor(r() * k));
    const t = (r() * 2 - 1) * half;
    const p = axis === 0 ? [t, a, b] : axis === 1 ? [a, t, b] : [a, b, t];
    out.set(p, i * 3);
  }
}

/** A flat field; the shader rolls waves through it. */
function terrain(out: Float32Array, n: number) {
  const cols = Math.round(Math.sqrt(n * 1.6));
  const rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    const c = i % cols;
    const rw = Math.floor(i / cols);
    out[i * 3] = (c / (cols - 1) - 0.5) * 3.2;
    out[i * 3 + 1] = 0;
    out[i * 3 + 2] = (rw / (rows - 1) - 0.5) * 2;
  }
}

/** A city of columns rising to different heights: a chart in 3D. */
function bars(out: Float32Array, n: number, r: () => number) {
  const k = 9;
  const heights = Array.from({ length: k * k }, (_, j) => {
    const x = (j % k) / (k - 1) - 0.5;
    const z = Math.floor(j / k) / (k - 1) - 0.5;
    // Taller toward the back right: growth.
    return 0.15 + Math.max(0, x * 0.9 - z * 0.9 + 0.6) * 1.1 * (0.6 + r() * 0.5);
  });
  for (let i = 0; i < n; i++) {
    const j = Math.floor(r() * k * k);
    const cx = ((j % k) / (k - 1) - 0.5) * 2;
    const cz = (Math.floor(j / k) / (k - 1) - 0.5) * 2;
    const h = heights[j];
    // On the faces of each column, so it reads as a solid.
    const u = (r() - 0.5) * 0.12;
    const side = r() < 0.5;
    out[i * 3] = cx + (side ? u : (r() < 0.5 ? -0.06 : 0.06));
    out[i * 3 + 1] = -0.9 + r() * h;
    out[i * 3 + 2] = cz + (side ? (r() < 0.5 ? -0.06 : 0.06) : u);
  }
}

/** A (2,3) torus knot: one line that never ends — an agent's loop. */
function knot(out: Float32Array, n: number, r: () => number) {
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const p = 2;
    const q = 3;
    const rr = 0.55 + 0.25 * Math.cos(q * t);
    const cx = rr * Math.cos(p * t);
    const cy = rr * Math.sin(p * t);
    const cz = 0.25 * Math.sin(q * t);
    const a = r() * Math.PI * 2;
    const tube = 0.09 * Math.sqrt(r());
    out[i * 3] = (cx + Math.cos(a) * tube) * 1.25;
    out[i * 3 + 1] = (cy + Math.sin(a) * tube) * 1.25;
    out[i * 3 + 2] = (cz + Math.cos(a + 1.3) * tube) * 1.25;
  }
}

/** Two strands and their rungs: a timeline that grows. */
function helix(out: Float32Array, n: number, r: () => number) {
  for (let i = 0; i < n; i++) {
    const t = r();
    const y = (t - 0.5) * 2.6;
    const a = t * Math.PI * 7;
    const rung = i % 5 === 0;
    if (rung) {
      const s = r() * 2 - 1;
      out[i * 3] = Math.cos(a) * 0.5 * s;
      out[i * 3 + 1] = y;
      out[i * 3 + 2] = Math.sin(a) * 0.5 * s;
    } else {
      const off = i % 2 ? 0 : Math.PI;
      const j = (r() - 0.5) * 0.06;
      out[i * 3] = Math.cos(a + off) * 0.5 + j;
      out[i * 3 + 1] = y + j;
      out[i * 3 + 2] = Math.sin(a + off) * 0.5 + j;
    }
  }
}

/** A ring with a glowing mouth: the way in. */
function portal(out: Float32Array, n: number, r: () => number) {
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2;
    const ring = i % 4 !== 0;
    const rad = ring ? 1 + (r() - 0.5) * 0.08 : Math.sqrt(r()) * 0.92;
    const z = ring ? (r() - 0.5) * 0.08 : (r() - 0.5) * 0.02;
    out[i * 3] = Math.cos(a) * rad;
    out[i * 3 + 1] = Math.sin(a) * rad;
    out[i * 3 + 2] = z;
  }
}

/** Points sampled from text set in the page font, centred, about 2 units wide. */
export async function glyph(out: Float32Array, n: number, text: string, r: () => number) {
  await document.fonts.ready;
  const W = 1000;
  const H = 420;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  const family = getComputedStyle(document.body).fontFamily;
  ctx.font = `800 360px ${family}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff";
  ctx.fillText(text, W / 2, H / 2 + 10);
  const data = ctx.getImageData(0, 0, W, H).data;
  const pts: number[] = [];
  for (let y = 0; y < H; y += 2) {
    for (let x = 0; x < W; x += 2) {
      if (data[(y * W + x) * 4 + 3] > 128) pts.push((x - W / 2) / (W / 2.2), -(y - H / 2) / (W / 2.2));
    }
  }
  const m = pts.length / 2;
  if (!m) return false;
  for (let i = 0; i < n; i++) {
    const j = Math.floor(r() * m);
    out[i * 3] = pts[j * 2];
    out[i * 3 + 1] = pts[j * 2 + 1];
    out[i * 3 + 2] = (r() - 0.5) * 0.06;
  }
  return true;
}

export function buildShapes(n: number) {
  const r = rng(7);
  const make = (fn: (o: Float32Array, n: number, r: () => number) => void) => {
    const o = new Float32Array(n * 3);
    fn(o, n, r);
    return o;
  };
  return {
    mind: make(mind),
    lattice: make(lattice),
    terrain: make((o, k) => terrain(o, k)),
    bars: make(bars),
    knot: make(knot),
    helix: make(helix),
    portal: make(portal),
    // Filled once the font has loaded; until then it is the mind.
    glyph: make(mind),
  } satisfies Record<Shape, Float32Array>;
}

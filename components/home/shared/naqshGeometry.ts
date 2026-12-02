/**
 * Geometry of the girih ornament (naqsh) used as a quiet background on the blue panels: the 8-point star «khatam» of
 * the Registan / Shah-i-Zinda tiles (Hankin's polygons-in-contact method on the 4.8.8 tiling, contact angle 67.5°).
 * Generated once from a few numbers, so the SVG stays small and crisp at any size.
 */

type Pt = [number, number];

const f = (n: number) => +n.toFixed(2);
const pt = (p: Pt) => `${f(p[0])} ${f(p[1])}`;

/* ---------- girih ---------- */

function hankin(poly: Pt[], theta: number) {
  const n = poly.length;
  const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const unit = (v: Pt): Pt => {
    const l = Math.hypot(v[0], v[1]);
    return [v[0] / l, v[1] / l];
  };
  const rot = (v: Pt, a: number): Pt => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
  const meet = (p: Pt, d: Pt, q: Pt, e: Pt): Pt => {
    const t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / (d[0] * e[1] - d[1] * e[0]);
    return [p[0] + d[0] * t, p[1] + d[1] * t];
  };
  // counter-clockwise on screen so that rotating an edge by +theta points inside
  let area = 0;
  for (let i = 0; i < n; i++) area += poly[i][0] * poly[(i + 1) % n][1] - poly[(i + 1) % n][0] * poly[i][1];
  if (area < 0) poly = [...poly].reverse();
  let lines = "";
  const star: Pt[] = [];
  for (let k = 0; k < n; k++) {
    const a = poly[k];
    const b = poly[(k + 1) % n];
    const c = poly[(k + 2) % n];
    const m1 = mid(a, b);
    const m2 = mid(b, c);
    const p = meet(m1, rot(unit([b[0] - a[0], b[1] - a[1]]), theta), m2, rot(unit([b[0] - c[0], b[1] - c[1]]), -theta));
    lines += `M${pt(m1)}L${pt(p)}L${pt(m2)}`;
    star.push(m1, p);
  }
  return { lines, star: `M${star.map(pt).join("L")}Z` };
}

let girihCache: { size: number; lines: string; fills: string } | null = null;

/** One square repeat of the khatam pattern: octagon-stars in the middle, cross-stars in the corners. */
export function girihTile() {
  if (girihCache) return girihCache;
  const s = 40;
  const a = s * (1 + Math.SQRT2);
  const R = s / (2 * Math.sin(Math.PI / 8));
  const c = a / 2;
  const theta = (67.5 * Math.PI) / 180;
  const oct = Array.from({ length: 8 }, (_, k): Pt => [c + R * Math.cos(Math.PI / 8 + (k * Math.PI) / 4), c + R * Math.sin(Math.PI / 8 + (k * Math.PI) / 4)]);
  const sq = (x: number, y: number) => Array.from({ length: 4 }, (_, k): Pt => [x + (s / Math.SQRT2) * Math.cos((k * Math.PI) / 2), y + (s / Math.SQRT2) * Math.sin((k * Math.PI) / 2)]);
  let lines = "";
  let fills = "";
  for (const poly of [oct, sq(0, 0), sq(a, 0), sq(0, a), sq(a, a)]) {
    const h = hankin(poly, theta);
    lines += h.lines;
    fills += h.star;
  }
  // a small rosette eye in every big star
  lines += `M${f(c + 7)} ${f(c)}A7 7 0 1 1 ${f(c - 7)} ${f(c)}A7 7 0 1 1 ${f(c + 7)} ${f(c)}Z`;
  girihCache = { size: f(a), lines, fills };
  return girihCache;
}

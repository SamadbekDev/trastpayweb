/**
 * Geometry of the Samarkand-style ornaments (naqsh) used as quiet section backgrounds.
 * Everything is generated once from a few numbers, so the SVG stays small and crisp at any size:
 *  - girih  — the 8-point star «khatam» of the Registan / Shah-i-Zinda tiles (Hankin's polygons-in-contact
 *             method on the 4.8.8 tiling, contact angle 67.5°)
 *  - shamsa — a sun medallion: 12-point star, lancet petals and a ring of pointed arches
 *  - islimi — the floral arabesque of ganch carving: a palmette with two curling scrolls, leaves and rumi buds
 *  - sitora — the 12-point stars of Timurid tilework (Hankin's method on the 3.12.12 tiling, contact angle 67.5°)
 */

type Pt = [number, number];

const f = (n: number) => +n.toFixed(2);
const pt = (p: Pt) => `${f(p[0])} ${f(p[1])}`;
const polar = (r: number, a: number): Pt => [r * Math.cos(a), r * Math.sin(a)];
const circle = (r: number) => `M${f(r)} 0A${f(r)} ${f(r)} 0 1 1 ${f(-r)} 0A${f(r)} ${f(r)} 0 1 1 ${f(r)} 0Z`;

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

/* ---------- sitora (12-point stars) ---------- */

let sitoraCache: { w: number; h: number; lines: string; fills: string } | null = null;

/** One rectangular repeat (w × h) of 12-point stars on a triangular lattice, with the small triangles between them. */
export function sitoraTile() {
  if (sitoraCache) return sitoraCache;
  const s = 20;
  const theta = (67.5 * Math.PI) / 180;
  const R = s / (2 * Math.sin(Math.PI / 12));
  const r = s / (2 * Math.tan(Math.PI / 12));
  const W = 2 * r;
  const rowH = Math.sqrt(3) * r;
  const H = 2 * rowH;
  const reg = (cx: number, cy: number) =>
    Array.from({ length: 12 }, (_, k): Pt => [cx + R * Math.cos(Math.PI / 12 + (k * Math.PI) / 6), cy + R * Math.sin(Math.PI / 12 + (k * Math.PI) / 6)]);
  // dodecagon centres covering the tile (a triangular lattice, every other row shifted by r)
  const lattice: Pt[] = [];
  for (let j = -1; j <= 3; j++) for (let i = -1; i <= 2; i++) lattice.push([i * W + (Math.abs(j) % 2 ? r : 0), j * rowH]);
  const near = (p: Pt) => p[0] > -R && p[0] < W + R && p[1] > -R && p[1] < H + R;
  let lines = "";
  let fills = "";
  for (const c of lattice.filter(near)) {
    const h = hankin(reg(c[0], c[1]), theta);
    lines += h.lines;
    fills += h.star;
  }
  // the triangles between three touching dodecagons
  const seen = new Set<string>();
  const dist = (p: Pt, q: Pt) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  for (const a of lattice)
    for (const b of lattice)
      for (const c of lattice) {
        if (a === b || b === c || a === c) continue;
        if (Math.abs(dist(a, b) - W) > 0.01 || Math.abs(dist(b, c) - W) > 0.01 || Math.abs(dist(a, c) - W) > 0.01) continue;
        const cen: Pt = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3];
        if (cen[0] < -s || cen[0] > W + s || cen[1] < -s || cen[1] > H + s) continue;
        const key = `${cen[0].toFixed(1)},${cen[1].toFixed(1)}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const tri = [a, b, c].map((n): Pt => {
          const v: Pt = [cen[0] - n[0], cen[1] - n[1]];
          const l = Math.hypot(v[0], v[1]);
          return [cen[0] + (v[0] / l) * (s / Math.sqrt(3)), cen[1] + (v[1] / l) * (s / Math.sqrt(3))];
        });
        lines += hankin(tri, theta).lines;
      }
  sitoraCache = { w: f(W), h: f(H), lines, fills };
  return sitoraCache;
}

/* ---------- shamsa ---------- */

let shamsaCache: { lines: string; fills: string } | null = null;

/** Sun medallion centred on 0,0 with radius 100 (viewBox -100 -100 200 200). */
export function shamsaMedallion() {
  if (shamsaCache) return shamsaCache;
  const n = 12;
  const TAU = Math.PI * 2;
  let lines = circle(98) + circle(94) + circle(80) + circle(36) + circle(5);
  let fills = "";
  // ring of pointed arches
  for (let k = 0; k < n * 2; k++) {
    const a = (k / (n * 2)) * TAU;
    const d = TAU / (n * 2) / 2;
    lines += `M${pt(polar(80, a - d))}L${pt(polar(87, a - d * 0.92))}Q${pt(polar(92, a - d * 0.55))} ${pt(polar(93, a))}Q${pt(polar(92, a + d * 0.55))} ${pt(polar(87, a + d * 0.92))}L${pt(polar(80, a + d))}`;
    const dot = polar(96, a + d);
    fills += `M${f(dot[0] - 1.1)} ${f(dot[1])}a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0`;
  }
  for (let k = 0; k < n; k++) {
    const a = (k / n) * TAU;
    const d = TAU / n / 2;
    // lancet petal + its inlaid core
    lines += `M${pt(polar(36, a - d))}C${pt(polar(58, a - d * 1.15))} ${pt(polar(66, a - d * 0.35))} ${pt(polar(78, a))}C${pt(polar(66, a + d * 0.35))} ${pt(polar(58, a + d * 1.15))} ${pt(polar(36, a + d))}`;
    fills += `M${pt(polar(42, a))}C${pt(polar(52, a - d * 0.7))} ${pt(polar(60, a - d * 0.25))} ${pt(polar(68, a))}C${pt(polar(60, a + d * 0.25))} ${pt(polar(52, a + d * 0.7))} ${pt(polar(42, a))}Z`;
    // slim drop between the petals
    const b = a + d;
    lines += `M${pt(polar(40, b))}Q${pt(polar(58, b - 0.06))} ${pt(polar(76, b))}Q${pt(polar(58, b + 0.06))} ${pt(polar(40, b))}`;
    // {12/5} star
    lines += `M${pt(polar(34, a))}L${pt(polar(34, ((k + 5) / n) * TAU))}`;
    // centre rosette
    fills += `M0 0Q${pt(polar(13, b - d * 0.9))} ${pt(polar(17, b))}Q${pt(polar(13, b + d * 0.9))} 0 0Z`;
  }
  shamsaCache = { lines, fills };
  return shamsaCache;
}

/* ---------- islimi ---------- */

function smooth(pts: Pt[]) {
  let d = `M${pt(pts[0])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${pt([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6])} ${pt([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6])} ${pt(p2)}`;
  }
  return d;
}

const at = (p: Pt, a: number, k: number): Pt => [p[0] + Math.cos(a) * k, p[1] + Math.sin(a) * k];

function leaf(p: Pt, ang: number, L: number, w: number) {
  return `M${pt(p)}Q${pt(at(p, ang - w, L * 0.62))} ${pt(at(p, ang, L))}Q${pt(at(p, ang + w, L * 0.62))} ${pt(p)}Z`;
}

/** Split palmette (rumi) at the end of a scroll. */
function rumi(p: Pt, ang: number, L: number, s: number) {
  const tip = at(p, ang - 0.25 * s, L);
  const notch = at(p, ang + 0.35 * s, L * 0.45);
  const tip2 = at(p, ang + 0.9 * s, L * 0.7);
  return `M${pt(p)}Q${pt(at(p, ang - 1.1 * s, L * 0.75))} ${pt(tip)}Q${pt(at(p, ang - 0.05 * s, L * 0.5))} ${pt(notch)}Q${pt(at(p, ang + 0.75 * s, L * 0.55))} ${pt(tip2)}Q${pt(at(p, ang + 1.5 * s, L * 0.35))} ${pt(p)}Z`;
}

function islimiHalf(sx: 1 | -1) {
  const X = (p: Pt): Pt => [p[0] * sx, p[1]];
  const A = (a: number) => (sx > 0 ? a : Math.PI - a);
  const C: Pt = [38, -10];
  const pts: Pt[] = [[0, 34], [12, 35], [27, 30], [40, 22]];
  for (let i = 0; i <= 36; i++) {
    const t = i / 36;
    const a = ((50 - t * 500) * Math.PI) / 180;
    const r = 28 * (1 - 0.72 * t);
    pts.push([C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)]);
  }
  let lines = smooth(pts.map(X));
  const end = pts[pts.length - 1];
  const before = pts[pts.length - 3];
  let fills = rumi(X(end), A(Math.atan2(end[1] - before[1], end[0] - before[0])), 10, sx);
  for (const [i, L] of [[3, 15], [9, 16], [15, 13]]) {
    const p = pts[4 + i];
    fills += leaf(X(p), A(Math.atan2(p[1] - C[1], p[0] - C[0]) + 0.5), L, 0.42);
  }
  lines += smooth(([[1, 22], [10, 14], [17, 2], [18, -8], [14, -12]] as Pt[]).map(X));
  fills += `M${pt(X([2, 20]))}Q${pt(X([14, 10]))} ${pt(X([16, -4]))}Q${pt(X([10, 4]))} ${pt(X([2, 12]))}Z`;
  fills += leaf(X([6, 34]), A(1.0), 16, 0.4);
  return { lines, fills };
}

let islimiCache: { lines: string; fills: string; w: number; h: number } | null = null;

/** One islimi motif centred on 0,0 (about 140 × 96) plus the brick repeat it tiles with (w × 2h). */
export function islimiMotif() {
  if (islimiCache) return islimiCache;
  const r = islimiHalf(1);
  const l = islimiHalf(-1);
  const palmette = "M0 34C11 22 13 0 0 -40C-13 0 -11 22 0 34Z";
  islimiCache = {
    lines: r.lines + l.lines + palmette + "M0 26C6 16 6 2 0 -16C-6 2 -6 16 0 26ZM0 26L0 -30",
    fills: r.fills + l.fills + palmette + "M-2.6 -46a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0 -5.2 0",
    w: 156,
    h: 118,
  };
  return islimiCache;
}

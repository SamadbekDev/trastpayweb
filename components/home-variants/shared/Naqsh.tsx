"use client";

import { girihTile, islimiMotif, shamsaMedallion, sitoraTile } from "./naqshGeometry";
import "./naqsh.css";

export type NaqshKind = "girih" | "shamsa" | "islimi" | "sitora" | "mandala";
/** colourways of the mandala on the white sections, one per design (see naqsh.css → «mandala») */
export type MandalaTone = "blue" | "half" | "half-pair" | "line" | "ice";

/** Tile scale per kind: [md, lg, lg + dense] */
const SCALE: Record<NaqshKind, [number, number, number]> = {
  girih: [1.18, 1.7, 1.25],
  islimi: [1.12, 1.35, 1.02],
  sitora: [0.9, 1.2, 0.92],
  shamsa: [0.62, 0.62, 0.5],
  mandala: [1, 1, 1],
};

/**
 * A quiet Samarkand ornament behind a section: anchored to one side (`side`) and fading towards the content.
 * Colour, strength and width come from CSS variables on the placement (see naqsh.css): --nq-color, --nq-o, --nq-w.
 * One type per design, so the user can compare them:
 *  - girih  → the main page «/» (8-point khatam stars)
 *  - shamsa → /home01 (sun rosettes; `md` = one big medallion, used in the footer)
 *  - islimi → /home03 (floral arabesque)
 *  - sitora → /home04 (12-point Timurid stars)
 *  - mandala → the medallion the user sent (traced into public/images/home-variants/naqsh-mandala*.svg), on the white
 *    sections of every design: one big (half off the side edge) + one small (bottom of the same side); `tone` picks the
 *    colourway: half «/» (one big half medallion, full section height), half-pair /home01 (the same + the small one
 *    back, one colour, in the opposite bottom corner), line /home03, ice /home04;
 *    `blue` (big + small, Trastpay blue) is the earlier «/» version, kept as an option
 */
export function Naqsh({
  kind,
  side = "right",
  size = "md",
  dense = false,
  tone = "blue",
  className = "",
}: {
  kind: NaqshKind;
  side?: "left" | "right";
  /** `lg` = the ornament field on 40–50% of the section, anchored to its side */
  size?: "md" | "lg";
  /** smaller tiles (more ornament per area) at a lower opacity — for the light sections */
  dense?: boolean;
  /** mandala only: its colourway */
  tone?: MandalaTone;
  className?: string;
}) {
  // A stable id from the props (useId differed between the server and the client on «/» and broke hydration).
  // The pattern paints with `currentColor` of the place it is defined in, so the id also carries the side and the
  // placement class: instances that share an id are identical, including their colour.
  const cls = className.trim().replace(/\s+/g, "-");
  const id = `nq-${kind}-${size}${dense ? "-dense" : ""}-${side}${cls ? `-${cls}` : ""}`;
  const scale = SCALE[kind][size === "md" ? 0 : dense ? 2 : 1];
  const medallion = kind === "shamsa" && size === "md";
  if (kind === "mandala")
    return (
      <span
        className={`nq nq--mandala nq--${side} ${tone === "half-pair" ? "nq-md--half nq-md--half-pair" : `nq-md--${tone}`} ${className}`}
        aria-hidden
      >
        <i className="nq-md nq-md--big" />
        <i className="nq-md nq-md--small" />
      </span>
    );
  return (
    <span className={`nq nq--${kind} nq--${side} nq--${size}${dense ? " nq--dense" : ""} ${className}`} aria-hidden>
      {medallion ? <Shamsa /> : <Field kind={kind} id={id} scale={scale} />}
    </span>
  );
}

function Field({ kind, id, scale }: { kind: NaqshKind; id: string; scale: number }) {
  let tile: React.ReactNode;
  let w: number;
  let h: number;
  if (kind === "girih") {
    const g = girihTile();
    w = h = g.size;
    tile = (
      <>
        <path className="nq__fill" d={g.fills} fillRule="evenodd" />
        <path className="nq__line" d={g.lines} />
      </>
    );
  } else if (kind === "sitora") {
    const t = sitoraTile();
    w = t.w;
    h = t.h;
    tile = (
      <>
        <path className="nq__fill" d={t.fills} fillRule="evenodd" />
        <path className="nq__line" d={t.lines} />
      </>
    );
  } else if (kind === "shamsa") {
    // a field of rosettes in a brick bond
    const m = shamsaMedallion();
    w = 212;
    h = 184 * 2;
    const rosette = (x: number, y: number) => (
      <g transform={`translate(${x} ${y})`}>
        <path className="nq__fill" d={m.fills} />
        <path className="nq__line" d={m.lines} />
      </g>
    );
    tile = (
      <>
        {rosette(w / 2, h / 4)}
        {rosette(0, (h * 3) / 4)}
        {rosette(w, (h * 3) / 4)}
      </>
    );
  } else {
    const m = islimiMotif();
    w = m.w;
    h = m.h * 2;
    const motif = (x: number, y: number, r: number) => (
      <g transform={`translate(${x} ${y}) rotate(${r})`}>
        <path className="nq__fill" d={m.fills} />
        <path className="nq__line" d={m.lines} />
      </g>
    );
    tile = (
      <>
        {motif(m.w / 2, m.h / 2, 0)}
        {motif(0, m.h * 1.5, 180)}
        {motif(m.w, m.h * 1.5, 180)}
      </>
    );
  }
  return (
    <svg className="nq__svg" width="100%" height="100%" focusable="false">
      <defs>
        <pattern id={id} width={w} height={h} patternUnits="userSpaceOnUse" patternTransform={`scale(${scale})`}>
          {tile}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function Shamsa() {
  const s = shamsaMedallion();
  return (
    <svg className="nq__medallion" viewBox="-100 -100 200 200" focusable="false">
      <g className="nq__turn">
        <path className="nq__fill" d={s.fills} />
        <path className="nq__line" d={s.lines} />
      </g>
    </svg>
  );
}

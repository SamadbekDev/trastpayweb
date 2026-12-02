"use client";

import { girihTile } from "./naqshGeometry";
import "./naqsh.css";

export type NaqshKind = "girih" | "mandala";

/** Girih tile scale per size. */
const SCALE = { md: 1.18, lg: 1.7 };

/**
 * A quiet Samarkand ornament behind a section, anchored to one side (`side`) and fading towards the content:
 *  - girih   → a field of 8-point khatam stars on the blue panels and in the footer; colour, strength and width come
 *              from CSS variables on the placement (see naqsh.css): --nq-color, --nq-o, --nq-w
 *  - mandala → the medallion the user sent (traced into public/images/home/naqsh-mandala.svg) on the white sections:
 *              one big medallion centred on the side edge, so half of it shows, as tall as the section allows
 */
export function Naqsh({
  kind,
  side = "right",
  size = "md",
  className = "",
}: {
  kind: NaqshKind;
  side?: "left" | "right";
  /** girih only: `lg` = the ornament field on 40–50% of the section, anchored to its side */
  size?: "md" | "lg";
  className?: string;
}) {
  if (kind === "mandala")
    return (
      <span className={`nq nq--mandala nq--${side} ${className}`} aria-hidden>
        <i className="nq-md" />
      </span>
    );
  // A stable id from the props (useId differed between the server and the client on «/» and broke hydration).
  // The pattern paints with `currentColor` of the place it is defined in, so the id also carries the side and the
  // placement class: instances that share an id are identical, including their colour.
  const cls = className.trim().replace(/\s+/g, "-");
  const id = `nq-${kind}-${size}-${side}${cls ? `-${cls}` : ""}`;
  const g = girihTile();
  return (
    <span className={`nq nq--${kind} nq--${side} nq--${size} ${className}`} aria-hidden>
      <svg className="nq__svg" width="100%" height="100%" focusable="false">
        <defs>
          <pattern id={id} width={g.size} height={g.size} patternUnits="userSpaceOnUse" patternTransform={`scale(${SCALE[size]})`}>
            <path className="nq__fill" d={g.fills} fillRule="evenodd" />
            <path className="nq__line" d={g.lines} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </span>
  );
}

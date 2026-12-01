/** 2px-stroke line icons on a 24 grid (the set used by the «Trastbank 2.0» concept). */
const P: Record<string, string> = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  arrowL: "M19 12H5M11 6l-6 6 6 6",
  arrowUR: "M7 17 17 7M8 7h9v9",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  phone2: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18h2",
  piggy: "M4 11a7 6 0 0 1 13-3l3-1v4l1 1v3h-2a7 6 0 0 1-3 3v2h-3v-1H9v1H6v-3a6 6 0 0 1-2-6Z",
  card: "M5.5 5h13a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3ZM2.5 10h19M6 15h4",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
  swap: "M7 4v16M3 8l4-4 4 4M17 20V4M21 16l-4 4-4-4",
  swapH: "M4 7h16M16 3l4 4-4 4M20 17H4M8 13l-4 4 4 4",
  bolt: "M13 2 4 14h7l-1 8 9-12h-7z",
  percent: "M19 5 5 19M7 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM17 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  check: "m5 12 4 4 10-10",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
  apple:
    "M16 3c-1.5.2-3 1.2-3.3 3 1.5.1 3-1 3.3-3ZM12 7.5c-1 0-2-.7-3-.7C6.5 6.8 5 9 5 12c0 4 2.5 9 4.5 9 1 0 1.5-.6 2.5-.6s1.5.6 2.5.6c1.5 0 3-2.5 3.8-4.5-2-1-2.8-4.5-.3-6.2-1-1.3-2.2-1.6-3-1.6-1 0-2 .8-3 .8Z",
  play: "M5 3.5v17l15-8.5z",
  telegram: "m21 4-18 7 6 2 2 6 3-4 5 4z",
  pause: "M8 5v14M16 5v14",
  doc: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8ZM14 3v5h5M9 13h6M9 17h4",
};

const FILLED = new Set(["apple", "play"]);

export type IconName = keyof typeof P;

export function Icon({ name, size = 20, className }: { name: IconName | string; size?: number; className?: string }) {
  const d = P[name];
  if (!d) return null;
  const filled = FILLED.has(name);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

const LOGOS = {
  white: "/images/home-variants/logo-white.svg",
  ink: "/images/home-variants/logo-ink.svg",
  mark: "/images/brand/trastbank-mark.svg",
} as const;

/** Trastbank logo artwork: white / ink logos of the «Trastbank 2.0» concept, or the blue dolphin mark. */
export function Logo({ tone = "white", className }: { tone?: keyof typeof LOGOS; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={LOGOS[tone]} alt="" aria-hidden className={className} />;
}

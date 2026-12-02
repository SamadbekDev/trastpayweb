/** 2px-stroke line icons on a 24 grid used by the home design. */
const P: Record<string, string> = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  arrowL: "M19 12H5M11 6l-6 6 6 6",
  arrowUR: "M7 17 17 7M8 7h9v9",
  phone2: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18h2",
  swap: "M7 4v16M3 8l4-4 4 4M17 20V4M21 16l-4 4-4-4",
  bolt: "M13 2 4 14h7l-1 8 9-12h-7z",
  percent: "M19 5 5 19M7 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM17 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  apple:
    "M16 3c-1.5.2-3 1.2-3.3 3 1.5.1 3-1 3.3-3ZM12 7.5c-1 0-2-.7-3-.7C6.5 6.8 5 9 5 12c0 4 2.5 9 4.5 9 1 0 1.5-.6 2.5-.6s1.5.6 2.5.6c1.5 0 3-2.5 3.8-4.5-2-1-2.8-4.5-.3-6.2-1-1.3-2.2-1.6-3-1.6-1 0-2 .8-3 .8Z",
  telegram: "m21 4-18 7 6 2 2 6 3-4 5 4z",
  doc: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8ZM14 3v5h5M9 13h6M9 17h4",
};

const FILLED = new Set(["apple"]);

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

/** The white Trastbank logo (on the blue panels of the home design). */
export function Logo({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/images/home/logo-white.svg" alt="" aria-hidden className={className} />;
}

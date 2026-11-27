"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "./styles";

/**
 * Building blocks of the «О банке» pages (Figma «Разделы о банке»).
 * Same visual system as the «Акционерам и инвесторам» pages: 1280 content, 968 + 32 + 280 grid, 28px panel radius, Open Sans.
 */

/** White panel of the main column (48px side padding, 41px top, 40px bottom). */
export function Card({
  children,
  className,
  id,
  compact,
  tall,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  /** 32px padding all round (the licence and legal-documents pages). */
  compact?: boolean;
  /** 70px bottom padding instead of 40 (the «Бизнес-план» frame). */
  tall?: boolean;
}) {
  return (
    <section
      id={id}
      className={cx(
        "scroll-mt-24 rounded-[24px] border border-[#E6E8EC] bg-white p-5 sm:p-8 lg:rounded-[28px]",
        compact ? "lg:p-8" : tall ? "lg:px-12 lg:pb-[70px] lg:pt-10" : "lg:px-12 lg:pb-10 lg:pt-10",
        className
      )}
    >
      {children}
    </section>
  );
}

/** Heading inside a panel («Стратегические цели»). */
export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={cx("text-[24px] font-semibold leading-8 text-[#110C30]", className)}>{children}</h2>
  );
}

/** Blue-barred note. */
export function Callout({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "rounded-[12px] border-l-4 border-[#2D6EE3] bg-[#F3F6FD] px-6 py-4 text-sm leading-5 text-[#110C30]",
        className
      )}
    >
      {children}
    </div>
  );
}

/** «Nothing here yet» note: dashed (6/4) outline by default, solid with `solid`. */
export function EmptyNote({
  title,
  children,
  icon = "∅",
  solid,
  className,
}: {
  title: string;
  children: ReactNode;
  icon?: ReactNode;
  solid?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "relative flex items-center gap-4 rounded-[20px] border bg-[#F3F6FD] px-6 py-5 lg:py-[23.5px]",
        solid ? "border-[#E6E8EC]" : "border-transparent",
        className
      )}
    >
      {!solid && (
        <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
          <rect
            x="0.5"
            y="0.5"
            rx="19.5"
            fill="none"
            stroke="#E6E8EC"
            strokeDasharray="6 4"
            style={{ width: "calc(100% - 1px)", height: "calc(100% - 1px)" }}
          />
        </svg>
      )}
      <span aria-hidden className="flex w-5 shrink-0 items-center justify-center text-[20px] font-semibold leading-5 text-[#110C30]">
        {icon}
      </span>
      <div>
        <p className="text-sm font-semibold leading-5 text-[#110C30]">{title}</p>
        <p className="mt-1 text-sm leading-5 text-[#636678]">{children}</p>
      </div>
    </div>
  );
}

/** Light-blue pill («Кредитование»). */
export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex h-9 items-center rounded-full bg-[#F3F6FD] px-3.5 text-sm font-semibold leading-5 text-[#2D6EE3]",
        className
      )}
    >
      {children}
    </span>
  );
}

/** Red «PDF» tile + title + meta line. */
export function DocCard({
  title,
  meta,
  href,
  kind = "PDF",
  className,
  style,
}: {
  title: string;
  meta: string;
  href?: string;
  kind?: "PDF" | "DOC";
  className?: string;
  style?: CSSProperties;
}) {
  const body = (
    <>
      <span className="flex h-11 w-10 shrink-0 items-end justify-center rounded-[8px] bg-[#F14831] pb-1.5 text-[12px] font-semibold leading-4 text-white">
        {kind}
      </span>
      <span className="min-w-0">
        <span className="block text-[14px] font-semibold leading-5 text-[#110C30]">{title}</span>
        <span className="mt-0.5 block text-xs font-semibold leading-4 tracking-[0.002em] text-[#636678]">{meta}</span>
      </span>
    </>
  );
  const cls = cx("flex items-center gap-3 rounded-[12px] border border-[#E6E8EC] bg-white px-4 py-3", className);
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={style}
      className={cx(cls, "transition-colors hover:border-[#2D6EE3]/40")}
    >
      {body}
    </a>
  ) : (
    <div className={cls} style={style}>
      {body}
    </div>
  );
}

export type DocItem = { title: string; meta: string; href?: string; kind?: "PDF" | "DOC" };

/** Two-column grid of document cards (gap 12). A lone last card keeps the width of 445px, as drawn. */
export function DocGrid({
  items,
  className,
  oddWidth = 445,
  lastMinHeight,
}: {
  items: DocItem[];
  className?: string;
  oddWidth?: number | null;
  /** The design draws the last card of the charter list 100px high. */
  lastMinHeight?: number;
}) {
  const odd = items.length % 2 === 1;
  return (
    <div className={cx("grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-y-4", className)}>
      {items.map((d, i) => (
        <DocCard
          key={`${d.title}-${d.meta}-${i}`}
          {...d}
          className={odd && oddWidth && i === items.length - 1 ? "sm:max-w-[var(--odd-w)]" : undefined}
          style={
            i === items.length - 1
              ? ({
                  ...(odd && oddWidth ? { "--odd-w": `${oddWidth}px` } : null),
                  ...(lastMinHeight ? { minHeight: lastMinHeight } : null),
                } as CSSProperties)
              : undefined
          }
        />
      ))}
    </div>
  );
}

/** Collapsible row with a «+» (the design shows them collapsed). */
export function Accordion({
  title,
  children,
  className,
  raised,
}: {
  title: ReactNode;
  children: ReactNode;
  className?: string;
  /** Title sits 6px above the middle (the «Политика качества» variant is 66px high). */
  raised?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={cx("rounded-[20px] border border-[#E6E8EC] bg-white", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cx(
          "flex w-full items-center justify-between gap-4 px-6 text-left text-sm font-semibold leading-5 text-[#110C30]",
          "h-[64px]"
        )}
      >
        <span className={raised ? "relative -top-[6px]" : undefined}>{title}</span>
        <span aria-hidden className="relative size-5 shrink-0 text-[#2D6EE3]">
          <span className="absolute left-1/2 top-1/2 h-[2px] w-[11px] -translate-x-1/2 -translate-y-1/2 rounded bg-current" />
          {!open && (
            <span className="absolute left-1/2 top-1/2 h-[11px] w-[2px] -translate-x-1/2 -translate-y-1/2 rounded bg-current" />
          )}
        </span>
      </button>
      {open && <div className="border-t border-[#E6E8EC] px-6 py-4 text-sm leading-5 text-[#110C30]">{children}</div>}
    </div>
  );
}

export function PrevNext({
  prev,
  next,
}: {
  prev?: { title: string; href: string };
  next?: { title: string; href: string };
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
      {prev ? (
        <Link
          href={prev.href}
          className="rounded-[20px] border border-[#E6E8EC] bg-white px-6 py-[18px] transition-colors hover:border-[#2D6EE3]/40"
        >
          <span className="block text-xs font-semibold leading-4 text-[#636678]">← Предыдущий раздел</span>
          <span className="mt-1 block text-sm font-semibold leading-5 text-[#2D6EE3]">{prev.title}</span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="rounded-[20px] border border-[#E6E8EC] bg-white px-6 py-[18px] text-right transition-colors hover:border-[#2D6EE3]/40"
        >
          <span className="block text-xs font-semibold leading-4 text-[#636678]">Следующий раздел →</span>
          <span className="mt-1 block text-sm font-semibold leading-5 text-[#2D6EE3]">{next.title}</span>
        </Link>
      ) : null}
    </div>
  );
}

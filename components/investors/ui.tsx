"use client";

import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Building blocks of the «Акционерам и инвесторам» pages (Figma «Разделы акционерам и инвесторам»).
 * Measured on the 1440px frames: 1280 content, 968 + 32 + 280 grid, 32px panel radius, Open Sans.
 */

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export const INK = "#110C30";
export const BLUE = "#2D6EE3";
export const MUTED = "#636678";
export const LINE = "#E6E8EC";
export const SOFT = "#F3F6FD";

/** White panel of the main column. */
export function Card({
  children,
  className,
  id,
  wide,
  roomy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  /** 48px side padding and 40px bottom padding (most pages) instead of 32px (the year-grouped document lists). */
  wide?: boolean;
  /** 48px bottom padding. */
  roomy?: boolean;
}) {
  return (
    <section
      id={id}
      className={cx(
        "scroll-mt-24 rounded-[24px] border border-[#E6E8EC] bg-white p-5 sm:p-8 lg:rounded-[28px] lg:pt-[41px]",
        wide && "lg:px-12",
        roomy ? "lg:pb-12" : wide ? "lg:pb-10" : "lg:pb-8",
        className
      )}
    >
      {children}
    </section>
  );
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cx(
        "text-[26px] font-semibold leading-8 text-[#110C30] lg:text-[32px] lg:leading-[40px]",
        className
      )}
    >
      {children}
    </h2>
  );
}

export function CardLead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx("mt-4 text-base leading-6 text-[#636678]", className)}>{children}</p>
  );
}

/** Blue-barred note («Годовой отчёт … — разные типы документов»). */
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

/** Dashed «nothing here yet» note. */
export function EmptyNote({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "flex items-center gap-4 rounded-[20px] border border-dashed border-[#C9D3EA] bg-[#F3F6FD] px-6 py-5 lg:py-6",
        className
      )}
    >
      <span aria-hidden className="w-5 shrink-0 text-center text-[20px] font-semibold leading-5 text-[#110C30]">
        ∅
      </span>
      <div>
        <p className="text-sm font-semibold leading-5 text-[#110C30]">{title}</p>
        <p className="mt-1 text-sm leading-5 text-[#636678]">{children}</p>
      </div>
    </div>
  );
}

export function Chip({
  children,
  active,
  onClick,
  className,
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        "inline-flex h-11 items-center rounded-full border px-3.5 text-sm font-semibold leading-5 transition-colors lg:h-9",
        active
          ? "border-[#2D6EE3] bg-[#2D6EE3] text-white"
          : "border-[#E6E8EC] bg-white text-[#110C30] hover:border-[#2D6EE3]/40",
        className
      )}
    >
      {children}
    </button>
  );
}

export function Chips({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("flex flex-wrap gap-2", className)}>{children}</div>;
}

/** Red «PDF» tile + title + meta line. */
export function DocCard({
  title,
  meta,
  href,
  className,
}: {
  title: string;
  meta: string;
  href?: string;
  className?: string;
}) {
  const body = (
    <>
      <span className="flex h-11 w-10 shrink-0 items-end justify-center rounded-[8px] bg-[#F14831] pb-1.5 text-[12px] font-semibold leading-4 text-white">
        PDF
      </span>
      <span className="min-w-0">
        <span className="block text-[14px] font-semibold leading-5 text-[#110C30]">{title}</span>
        <span className="mt-0.5 block text-xs font-semibold leading-4 tracking-[0.002em] text-[#636678]">{meta}</span>
      </span>
    </>
  );
  const cls = cx(
    "flex items-center gap-3 rounded-[12px] border border-[#E6E8EC] bg-white px-4 py-3",
    className
  );
  return href ? (
    <Link href={href} className={cx(cls, "transition-colors hover:border-[#2D6EE3]/40")}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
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
          className="rounded-[20px] border border-[#E6E8EC] bg-white px-6 py-4 transition-colors hover:border-[#2D6EE3]/40"
        >
          <span className="block text-xs leading-4 text-[#636678]">← Предыдущий раздел</span>
          <span className="mt-2 block text-sm font-semibold leading-5 text-[#2D6EE3]">{prev.title}</span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="rounded-[20px] border border-[#E6E8EC] bg-white px-6 py-4 text-right transition-colors hover:border-[#2D6EE3]/40"
        >
          <span className="block text-xs leading-4 text-[#636678]">Следующий раздел →</span>
          <span className="mt-2 block text-sm font-semibold leading-5 text-[#2D6EE3]">{next.title}</span>
        </Link>
      ) : null}
    </div>
  );
}

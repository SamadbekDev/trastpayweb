"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import StaticPageShell from "@/components/layout/StaticPageShell";
import SkeletonImage from "@/components/ui/SkeletonImage";
import {
  INV_BASE,
  INV_GROUPS,
  INV_ORDER,
  INV_OVERVIEW,
  INV_PAGES,
  invGroup,
  invHref,
  invPage,
  type InvArt,
  type InvGroupId,
} from "@/data/investorsNav";
import { invFont, invTitleFont } from "./font";
import { PrevNext, cx } from "./ui";

/* ───────────── Breadcrumbs ───────────── */

export function InvBreadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-x-[8.67px] text-[14px] leading-5">
      {items.map((c, i) => {
        const last = i === items.length - 1;
        return (
          <span key={`${c.label}-${i}`} className="flex items-center gap-[8.67px]">
            {c.href && !last ? (
              <Link href={c.href} className="text-[#636678] transition-colors hover:text-[#2D6EE3]">
                {c.label}
              </Link>
            ) : (
              <span className={last ? "text-[#110C30]" : "text-[#636678]"} aria-current={last ? "page" : undefined}>
                {c.label}
              </span>
            )}
            {!last && <span className="text-[#636678]">/</span>}
          </span>
        );
      })}
    </nav>
  );
}

/* ───────────── Hero banner ───────────── */

/** Soft blue banner of the section pages with two translucent discs and a 3D picture on the right. */
export function InvHero({
  eyebrow,
  title,
  subtitle,
  art,
  titleInter,
  subtitleWidth,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  art: InvArt;
  titleInter?: boolean;
  subtitleWidth?: number;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-[24px] border border-[#E1E4ED] px-5 py-8 sm:px-8 lg:h-[326px] lg:rounded-[28px] lg:px-[48px] lg:py-0"
      style={{ background: "linear-gradient(160deg, #F3F6FD 0%, #E1E9FB 100%)" }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-[149px] left-[980px] hidden size-[342px] rounded-full bg-[#2D6EE3]/[0.08] lg:block"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-[1100px] top-[162px] hidden size-[220px] rounded-full bg-[#2D6EE3]/[0.05] lg:block"
      />
      <div className="relative lg:absolute lg:left-[48px] lg:top-0 lg:flex lg:h-full lg:w-[min(780px,calc(100%-380px))] lg:flex-col lg:justify-center">
        <p className="text-xs font-semibold uppercase leading-4 tracking-[0.04em] text-[#2D6EE3]">{eyebrow}</p>
        <h1
          className={cx(
            "mt-3 text-[34px] font-semibold leading-[40px] text-[#110C30] sm:text-[44px] sm:leading-[52px] lg:mt-[10px] lg:text-[56px] lg:leading-[64px]",
            titleInter && invTitleFont.className
          )}
        >
          {title}
        </h1>
        <p
          className="mt-2 text-base leading-6 text-[#636678] lg:mt-3 lg:text-[18px] lg:leading-[28px]"
          style={{ maxWidth: subtitleWidth ?? 760 }}
        >
          {subtitle}
        </p>
      </div>
      {art.dashed && (
        <svg
          aria-hidden
          className="pointer-events-none absolute right-[32px] top-[34px] hidden lg:block"
          width="401"
          height="258"
        >
          <rect x="0.5" y="0.5" width="400" height="257" rx="16" fill="none" stroke="#A9BCE8" strokeDasharray="6 4" />
        </svg>
      )}
      <div
        className="mx-auto mt-6 w-full max-w-[320px] lg:absolute lg:right-[var(--art-r)] lg:top-[var(--art-t)] lg:mx-0 lg:mt-0 lg:w-[var(--art-w)] lg:max-w-none"
        style={
          {
            "--art-r": `${1280 - art.left - art.width}px`,
            "--art-t": `${art.top}px`,
            "--art-w": `${art.width}px`,
            "--art-h": art.height ? `${art.height}px` : "auto",
          } as React.CSSProperties
        }
      >
        <SkeletonImage
          src={art.src}
          alt=""
          width={843}
          height={600}
          unoptimized
          priority
          className={cx("h-auto w-full", art.height ? "lg:h-[var(--art-h)] lg:object-fill" : undefined)}
        />
      </div>
    </div>
  );
}

/* ───────────── Sidebar ───────────── */

function SideLink({
  href,
  active,
  children,
  className,
}: {
  href: string;
  active?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cx(
        "block rounded-[10px] text-[14px] leading-5 transition-colors",
        active ? "bg-[#F3F6FD] font-semibold text-[#2D6EE3]" : "text-[#110C30] hover:text-[#2D6EE3]",
        className
      )}
    >
      {children}
    </Link>
  );
}

export function InvSidebar({ activeSlug }: { activeSlug?: string }) {
  const activeGroup = activeSlug ? invPage(activeSlug)?.group : undefined;
  const [open, setOpen] = useState<InvGroupId | null>(activeGroup ?? null);

  return (
    <aside className="rounded-[24px] border border-[#E6E8EC] bg-white px-6 pb-4 pt-6 lg:rounded-[28px]">
      <Link href={INV_BASE} className="block text-[24px] font-semibold leading-8 text-[#2D6EE3]">
        Акционерам и инвесторам
      </Link>
      <nav aria-label="Разделы для инвесторов" className="pt-[9px]">
        <SideLink href={INV_OVERVIEW.href} active={!activeSlug} className="my-2 px-3 py-2">
          {INV_OVERVIEW.title}
        </SideLink>
        {INV_GROUPS.map((g) => {
          const pages = INV_PAGES.filter((p) => p.group === g.id);
          const expanded = open === g.id;
          const isActive = activeGroup === g.id;
          return (
            <div key={g.id}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : g.id)}
                className={cx(
                  "flex w-full items-center justify-between gap-2 px-3 pt-4 text-left text-[14px] font-semibold leading-5",
                  expanded ? "pb-[10px]" : "pb-4",
                  isActive || expanded ? "text-[#2D6EE3]" : "text-[#110C30] hover:text-[#2D6EE3]"
                )}
              >
                <span>{g.title}</span>
                {expanded ? (
                  <ChevronDown size={16} strokeWidth={2} className="shrink-0 text-[#636678]" />
                ) : (
                  <ChevronRight size={16} strokeWidth={2} className="shrink-0 text-[#636678]" />
                )}
              </button>
              {expanded && (
                <div className="flex flex-col gap-0.5 border-l border-[#E6E8EC] pb-2 pl-[12px]">
                  {pages.map((p) => (
                    <SideLink
                      key={p.slug}
                      href={invHref(p.slug)}
                      active={p.slug === activeSlug}
                      className="px-3 py-2"
                    >
                      {p.title}
                    </SideLink>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

/* ───────────── Page frame ───────────── */

export default function InvestorsLayout({ slug, children }: { slug: string; children: ReactNode }) {
  const page = invPage(slug);
  if (!page) return null;
  const group = invGroup(page.group);
  const idx = INV_ORDER.findIndex((p) => p.href === invHref(slug));
  const prev = idx > 0 ? INV_ORDER[idx - 1] : undefined;
  const next = idx < INV_ORDER.length - 1 ? INV_ORDER[idx + 1] : undefined;
  const firstOfGroup = INV_PAGES.find((p) => p.group === page.group)!;

  return (
    <StaticPageShell showProductNav={false}>
      <div className={cx(invFont.className, "bg-[#F3F6FD] pb-16 text-[#110C30] lg:pb-[120px]")}>
        <div className="container-page">
          <div className="pt-4 lg:pt-6">
            <InvBreadcrumbs
              items={[
                { label: "Главная", href: "/" },
                { label: "Акционерам и инвесторам", href: INV_BASE },
                { label: group.title, href: invHref(firstOfGroup.slug) },
                { label: page.title },
              ]}
            />
          </div>
          <div className="mt-4 lg:mt-5">
            <InvHero
              eyebrow={group.title}
              title={page.title}
              subtitle={page.subtitle}
              art={page.art}
              titleInter={page.titleInter}
              subtitleWidth={page.subtitleWidth}
            />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-x-8 lg:items-start">
            <div className="flex min-w-0 flex-col gap-5">
              {children}
              <PrevNext prev={prev} next={next} />
            </div>
            <div>
              <InvSidebar activeSlug={slug} />
            </div>
          </div>
        </div>
      </div>
    </StaticPageShell>
  );
}

"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import {
  Award,
  Building2,
  ChartColumn,
  ChevronDown,
  ChevronRight,
  CircleEqual,
  ClipboardList,
  Clock,
  Eye,
  FileCheck,
  GraduationCap,
  Landmark,
  Network,
  Scale,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import StaticPageShell from "@/components/layout/StaticPageShell";
import SkeletonImage from "@/components/ui/SkeletonImage";
import {
  AB_BASE,
  AB_GROUPS,
  AB_PAGES,
  abGroup,
  abHref,
  abPage,
  type AbArt,
  type AbGroupId,
  type AbIconName,
} from "@/data/aboutBank";
import { abFont } from "./font";
import { cx } from "./styles";
import { PrevNext } from "./ui";

const ICONS: Record<AbIconName, LucideIcon> = {
  target: Target,
  clock: Clock,
  "trending-up": TrendingUp,
  "clipboard-list": ClipboardList,
  "shield-check": ShieldCheck,
  users: Users,
  scale: Scale,
  network: Network,
  "search-check": SearchCheck,
  eye: Eye,
  building: Building2,
  chart: ChartColumn,
  award: Award,
  "file-check": FileCheck,
  "shield-alert": ShieldAlert,
  "circle-equal": CircleEqual,
  "graduation-cap": GraduationCap,
};

/* ───────────── Breadcrumbs ───────────── */

export function AbBreadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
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

/** The blue icon tile with two thin rings, a gold dot and the little bank badge (box 400×260 inside the hero). */
function IconArt({ icon }: { icon: AbIconName }) {
  const Icon = ICONS[icon];
  return (
    <div className="relative h-[260px] w-[400px]">
      <svg aria-hidden width="400" height="260" viewBox="0 0 400 260" className="absolute inset-0">
        <circle cx="200" cy="130" r="179.5" fill="none" stroke="rgba(45,110,227,0.14)" />
        <circle cx="200" cy="130" r="139.5" fill="none" stroke="rgba(45,110,227,0.14)" />
      </svg>
      <span aria-hidden className="absolute left-[96px] top-[52px] size-[18px] rounded-full bg-[#C9A15B]" />
      <span
        className="absolute left-[112px] top-[42px] flex size-[176px] items-center justify-center rounded-[44px] text-white"
        style={{
          background: "linear-gradient(135deg, #2B6BE3 0%, #5B94F0 100%)",
          boxShadow: "0 22px 40px rgba(45,110,227,0.28)",
        }}
      >
        <Icon size={96} strokeWidth={2} />
      </span>
      <span
        aria-hidden
        className="absolute left-[270px] top-[150px] flex size-[64px] items-center justify-center rounded-[20px] bg-white/80 text-[#2D6EE3] shadow-[0_10px_24px_rgba(45,110,227,0.14)]"
      >
        <Landmark size={30} strokeWidth={2} />
      </span>
    </div>
  );
}

/** Soft blue banner of the section pages (1280×326 at 1440): text on the left, art box on the right. */
export function AbHero({
  eyebrow,
  title,
  subtitle,
  art,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  art: AbArt;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-[24px] border border-[#E6E8EC] px-5 py-8 sm:px-8 lg:h-[326px] lg:rounded-[28px] lg:px-[48px] lg:py-0"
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
      <div className="relative lg:absolute lg:left-[48px] lg:top-0 lg:flex lg:h-full lg:w-[min(780px,calc(100%-380px))] lg:flex-col lg:justify-center lg:pt-0.5">
        <p className="text-xs font-semibold uppercase leading-4 text-[#2D6EE3]">{eyebrow}</p>
        <h1 className="mt-3 text-[34px] font-semibold leading-[40px] text-[#110C30] sm:text-[44px] sm:leading-[52px] lg:mt-[10px] lg:text-[56px] lg:leading-[64px]">
          {title}
        </h1>
        <p className="mt-2 text-base leading-6 text-[#636678] lg:mt-3 lg:text-[18px] lg:leading-[28px]">{subtitle}</p>
      </div>
      <div
        className="mx-auto mt-6 h-[208px] w-[320px] max-w-full lg:absolute lg:right-[33px] lg:top-[33px] lg:mx-0 lg:mt-0 lg:h-[260px] lg:w-[400px]"
        style={{ "--ab-s": 0.8 } as CSSProperties}
      >
        <div className="h-[260px] w-[400px] origin-top-left scale-[var(--ab-s)] lg:scale-100">
          {"icon" in art ? (
            <IconArt icon={art.icon} />
          ) : (
            <SkeletonImage
              src={art.picture}
              alt=""
              width={800}
              height={520}
              unoptimized
              priority
              className="h-[260px] w-[400px] rounded-[20px] object-cover"
            />
          )}
        </div>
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

export function AbSidebar({ activeSlug, noTitle, className }: { activeSlug?: string; noTitle?: boolean; className?: string }) {
  const activeGroup = activeSlug ? abPage(activeSlug)?.group : undefined;
  const [open, setOpen] = useState<AbGroupId | null>(activeGroup ?? null);

  return (
    <aside className={cx("rounded-[24px] border border-[#E6E8EC] bg-white px-6 pb-4 pt-6 lg:rounded-[28px]", className)}>
      {!noTitle && (
        <Link href={AB_BASE} className="block text-[24px] font-semibold leading-8 text-[#2D6EE3]">
          О банке
        </Link>
      )}
      <nav aria-label="Разделы «О банке»" className={noTitle ? undefined : "pt-2"}>
        <SideLink href={AB_BASE} active={!activeSlug} className={cx("px-3 py-2", noTitle ? "mb-2" : "my-2")}>
          Обзор раздела
        </SideLink>
        {AB_GROUPS.map((g) => {
          const pages = AB_PAGES.filter((p) => p.group === g.id);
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
                  <ChevronDown size={16} strokeWidth={2.4} className="-mr-1 shrink-0 text-[#4B4F63]" />
                ) : (
                  <ChevronRight size={16} strokeWidth={2.4} className="-mr-1 shrink-0 text-[#4B4F63]" />
                )}
              </button>
              {expanded && (
                <div className="pb-2">
                  <div className="flex flex-col gap-0.5 border-l border-[#E6E8EC] pl-[12px]">
                    {pages.map((p) => (
                      <SideLink key={p.slug} href={abHref(p.slug)} active={p.slug === activeSlug} className="px-3 py-2">
                        {p.title}
                      </SideLink>
                    ))}
                  </div>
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

/** The frames leave more room above the portals strip on one page (pager → strip is 101px instead of 80). */
const EXTRA_BOTTOM: Record<string, number> = { filialy: 21 };

const ORDER = AB_PAGES.map((p) => ({ title: p.title, href: abHref(p.slug) }));

export default function AboutBankLayout({ slug, children }: { slug: string; children: ReactNode }) {
  const page = abPage(slug);
  if (!page) return null;
  const group = abGroup(page.group);
  const idx = ORDER.findIndex((p) => p.href === abHref(slug));
  const prev = idx > 0 ? ORDER[idx - 1] : { title: "Обзор раздела", href: AB_BASE };
  const next = idx < ORDER.length - 1 ? ORDER[idx + 1] : undefined;
  const firstOfGroup = AB_PAGES.find((p) => p.group === page.group)!;

  return (
    <StaticPageShell showProductNav={false}>
      <div
        className={cx(abFont.className, "bg-[#F3F6FD] pb-16 text-[#110C30] lg:pb-[var(--ab-pb)]")}
        style={{ "--ab-pb": `${80 + (EXTRA_BOTTOM[slug] ?? 0)}px` } as CSSProperties}
      >
        <div className="container-page">
          <div className="pt-4 lg:pt-6">
            <AbBreadcrumbs
              items={[
                { label: "Главная", href: "/" },
                { label: "О банке", href: AB_BASE },
                { label: group.title, href: abHref(firstOfGroup.slug) },
                { label: page.title },
              ]}
            />
          </div>
          <div className="mt-4 lg:mt-5">
            <AbHero eyebrow={group.title} title={page.title} subtitle={page.subtitle} art={page.art} />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start lg:gap-x-8">
            <div className="flex min-w-0 flex-col gap-5">
              {children}
              <PrevNext prev={prev} next={next} />
            </div>
            <div>
              <AbSidebar activeSlug={slug} />
            </div>
          </div>
        </div>
      </div>
    </StaticPageShell>
  );
}

"use client";
/* eslint-disable @next/next/no-img-element -- CMS media and local artwork, same as the rest of the home design (unoptimized) */

import { useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { TrastbankError } from "@/components/PageStatus";
import { Heading, Waves } from "../sections";
import { Naqsh } from "../shared/Naqsh";
import { Icon } from "../shared/icons";
import { useReveal } from "../shared/motion";
import { pad2, splitAccent, vars } from "../shared/text";
import { fontVars } from "../font";
import "../home.css";
import "./page.css";

/*
 * Building blocks of the content pages in the main page's design (see /tarify): the root with the scroll reveal,
 * the deep Trastpay-blue hero with waves + girih, the white / alt sections with the half mandala, the numbered
 * tf-cards, the glass quick links, segmented switchers, side menu, pager and loading / error states.
 */

export type Crumb = { label: string; href?: string };
export type HeroLink = { id?: string; label: string; href: string };
export type Fact = { value: string; label: string };

const isExternal = (href: string) => /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
/** Documents by extension, and CMS uploads served by the API (`/api/media/<id>`), which are no pages of the site. */
const isFile = (href: string) => /\.(pdf|docx?|xlsx?|zip|rar)(\?|$)/i.test(href) || href.startsWith("/api/");

/** `<a>` for files / other sites (new tab), `next/link` for pages of the site. */
export function SmartLink({ href, className, children, ...rest }: { href: string; className?: string; children: ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  if (isExternal(href) || isFile(href)) {
    const blank = !href.startsWith("tel:") && !href.startsWith("mailto:");
    return (
      <a href={href} className={className} target={blank ? "_blank" : undefined} rel={blank ? "noopener noreferrer" : undefined} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

/** Root of a page: the home design scopes + the page's own prefix class, scroll reveal for every `[data-rv]` inside. */
export function PageRoot({ prefix, children }: { prefix: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  return (
    <div ref={root} className={`hv1 hv4 hv4-deep pg ${prefix} ${fontVars}`}>
      {children}
    </div>
  );
}

export function Crumbs({ items }: { items: Crumb[] }) {
  if (!items.length) return null;
  return (
    <nav aria-label="breadcrumb">
      <ol className="pg-crumbs">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.label}-${i}`}>
              {c.href && !last ? (
                <Link href={c.href}>{c.label}</Link>
              ) : (
                <span aria-current={last ? "page" : undefined}>{c.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Two-tone headline: the last word(s) in the ice gradient. */
export function AccentTitle({ title, as: Tag = "h1", className = "pg-hero__title" }: { title: string; as?: "h1" | "h2"; className?: string }) {
  const { head, tail } = splitAccent(title);
  return (
    <Tag className={className}>
      {head} <em>{tail}</em>
    </Tag>
  );
}

/**
 * The deep hero: waves, glow, girih on the right, crumbs, eyebrow, optional switcher (`nav`), the two-tone title,
 * lead, extra content and buttons on the left; quick links / facts / any `aside` on the right.
 * `status` shows the skeleton while the data loads and the retry card when it failed.
 * `k` replays the entrance of the texts (other tab / language).
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  nav,
  extra,
  cta,
  aside,
  status = "ready",
  onRetry,
  k,
}: {
  crumbs?: Crumb[];
  eyebrow?: string;
  title?: string;
  lead?: ReactNode;
  nav?: ReactNode;
  extra?: ReactNode;
  cta?: ReactNode;
  aside?: ReactNode;
  status?: "ready" | "loading" | "error";
  onRetry?: () => void;
  k?: string;
}) {
  const solo = !aside || status !== "ready";
  return (
    <section className="tb-hero tb-on-deep pg-hero">
      <Waves />
      <div className="tb-hero__glow" aria-hidden />
      <Naqsh kind="girih" side="right" size="lg" className="nq--on-deep" />
      <div className="tb-container">
        <div className={`pg-hero__grid${solo ? " is-solo" : ""}`}>
          <div className="pg-hero__main">
            {crumbs && <Crumbs items={crumbs} />}
            {eyebrow && <span className="tb-eyebrow">{eyebrow}</span>}
            {status === "loading" ? (
              <div className="tf-skel" aria-hidden style={{ marginTop: 26 }}>
                <i />
                <i />
                <i />
              </div>
            ) : status === "error" ? (
              <div className="pg-error">
                <TrastbankError onRetry={onRetry} />
              </div>
            ) : (
              <>
                {nav}
                {title && <AccentTitle key={`t-${k}`} title={title} />}
                {lead && (
                  <p key={`d-${k}`} className="pg-hero__lead">
                    {lead}
                  </p>
                )}
                {extra && <div className="pg-hero__extra">{extra}</div>}
                {cta && <div className="pg-hero__cta">{cta}</div>}
              </>
            )}
          </div>
          {!solo && aside}
        </div>
      </div>
    </section>
  );
}

/** Segmented switcher with the sliding white pill (2–4 items); more items → use `Chips`. */
export function Segmented<T extends string>({
  items,
  active,
  onChange,
  label,
  light,
}: {
  items: { id: T; label: string }[];
  active: T;
  onChange: (id: T) => void;
  label: string;
  light?: boolean;
}) {
  const at = Math.max(0, items.findIndex((i) => i.id === active));
  return (
    <div className={`tf-seg${light ? " tf-seg--light" : ""}`} role="tablist" aria-label={label} style={vars({ "--x": at, "--n": items.length })}>
      <span className="tf-seg__pill" aria-hidden />
      {items.map((a) => (
        <button
          key={a.id}
          type="button"
          role="tab"
          aria-selected={a.id === active}
          className={`tf-seg__btn${a.id === active ? " is-active" : ""}`}
          onClick={() => onChange(a.id)}
        >
          {a.label}
        </button>
      ))}
    </div>
  );
}

/** Wrapping pill filters (any number of items). */
export function Chips<T extends string>({
  items,
  active,
  onChange,
  label,
  light,
}: {
  items: { id: T; label: string }[];
  active: T;
  onChange: (id: T) => void;
  label: string;
  light?: boolean;
}) {
  return (
    <div className={`pg-chips${light ? " pg-chips--light" : ""}`} role="tablist" aria-label={label}>
      {items.map((a) => (
        <button key={a.id} type="button" role="tab" aria-selected={a.id === active} className={a.id === active ? "is-active" : undefined} onClick={() => onChange(a.id)}>
          {a.label}
        </button>
      ))}
    </div>
  );
}

/** Page numbers with "…" gaps: 1 … 4 5 6 … 12 */
function pageList(page: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: (number | "gap")[] = [1];
  const from = Math.max(2, Math.min(page - 1, total - 4));
  const to = Math.min(total - 1, Math.max(page + 1, 5));
  if (from > 2) out.push("gap");
  for (let p = from; p <= to; p++) out.push(p);
  if (to < total - 1) out.push("gap");
  out.push(total);
  return out;
}

/** Numbered pager under a list; hidden when everything fits on one page. */
export function Pagination({
  page,
  total,
  onChange,
  label,
  prevLabel,
  nextLabel,
  summary,
}: {
  page: number;
  total: number;
  onChange: (page: number) => void;
  label: string;
  prevLabel: string;
  nextLabel: string;
  /** e.g. "Showing 10 of 45" — shown on the right */
  summary?: string;
}) {
  if (total <= 1) return null;
  return (
    <nav className="pg-paging" aria-label={label}>
      <button type="button" className="pg-paging__step is-prev" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label={prevLabel}>
        <Icon name="chevronR" size={16} />
        <span>{prevLabel}</span>
      </button>
      <div className="pg-paging__pages">
        {pageList(page, total).map((p, i) =>
          p === "gap" ? (
            <span key={`g${i}`} className="pg-paging__gap" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              className={`pg-paging__num${p === page ? " is-active" : ""}`}
              aria-current={p === page ? "page" : undefined}
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          ),
        )}
      </div>
      <button type="button" className="pg-paging__step is-next" disabled={page >= total} onClick={() => onChange(page + 1)} aria-label={nextLabel}>
        <span>{nextLabel}</span>
        <Icon name="chevronR" size={16} />
      </button>
      {summary && <span className="pg-paging__summary">{summary}</span>}
    </nav>
  );
}

/** Glass card of numbered quick links (right side of the hero). */
export function QuickLinks({ title, items, k }: { title?: string; items: HeroLink[]; k?: string }) {
  if (!items.length) return null;
  return (
    <aside key={`l-${k}`} className="tf-links">
      {title && <h2>{title}</h2>}
      <ul>
        {items.map((l, i) => (
          <li key={l.id ?? `${l.href}-${i}`}>
            <SmartLink href={l.href} className="tf-links__item">
              {/* CMS labels may end with their own «↗» — the row has its arrow icon */}
              <span>{l.label.replace(/\s*[↗→]\s*$/u, "")}</span>
              <Icon name="arrowUR" size={18} />
            </SmartLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Glass card of key figures (right side of the hero). */
export function HeroFacts({ title, items, k }: { title?: string; items: Fact[]; k?: string }) {
  if (!items.length) return null;
  return (
    <aside key={`f-${k}`} className="tf-links">
      {title && <h2>{title}</h2>}
      <dl className="pg-facts">
        {items.map((f, i) => (
          <div key={`${f.label}-${i}`}>
            <dt className="tb-num">{f.value}</dt>
            <dd>{f.label}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

/** White (or `alt` light-blue) section with the half mandala and an optional `Heading`. */
export function PageSection({
  id,
  eyebrow,
  title,
  lead,
  alt,
  tight,
  side = "right",
  actions,
  className = "",
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  lead?: ReactNode;
  alt?: boolean;
  tight?: boolean;
  side?: "left" | "right";
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`tb-section pg-section${alt ? " tb-section--alt" : ""}${tight ? " pg-section--tight" : ""} ${className}`}>
      <Naqsh kind="mandala" side={side} />
      <div className="tb-container">
        {(title || lead || actions) && (
          <div className="tb-section__head">
            {title ? <Heading eyebrow={eyebrow ?? ""} title={title} /> : <span />}
            {lead && (
              <p className="tb-lead" data-rv style={vars({ "--i": 1 })}>
                {lead}
              </p>
            )}
            {actions && (
              <div className="tb-head-actions" data-rv style={vars({ "--i": 1 })}>
                {actions}
              </div>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function CardGrid({ cols = 3, children, k }: { cols?: 2 | 3 | 4; children: ReactNode; k?: string }) {
  return (
    <div key={k} className={`tf-grid${cols === 3 ? "" : ` tf-grid--${cols}`}`}>
      {children}
    </div>
  );
}

/**
 * A numbered tile in the /tarify style: icon (or picture), number, arrow, title, text, extra and «more».
 * Rendered as a link when `href` is set, as a button with `onClick`, otherwise as a plain card.
 */
export function TileCard({
  href,
  onClick,
  index,
  icon = "doc",
  image,
  imageFit = "cover",
  media,
  title,
  text,
  more,
  children,
  auto,
  textLines,
}: {
  href?: string;
  onClick?: () => void;
  index: number;
  /** cut the text after N lines with "…" */
  textLines?: number;
  icon?: string;
  /** a picture on top of the card instead of the icon */
  image?: string;
  imageFit?: "cover" | "contain";
  /** a small picture inside the icon tile */
  media?: string;
  title: string;
  text?: ReactNode;
  more?: string;
  children?: ReactNode;
  auto?: boolean;
}) {
  const interactive = Boolean(href || onClick);
  const body = (
    <>
      {image ? (
        <span className={`tf-card__media${imageFit === "contain" ? " is-contain" : ""}`}>
          <img src={image} alt="" loading="lazy" />
        </span>
      ) : (
        <span className="tf-card__doc">{media ? <img src={media} alt="" loading="lazy" /> : <Icon name={icon} size={22} />}</span>
      )}
      {interactive && (
        <span className="tb-tile__go">
          <Icon name="arrowUR" />
        </span>
      )}
      <h3>{title}</h3>
      {text && (
        <div
          className="tf-card__text"
          style={
            textLines
              ? {
                  display: "-webkit-box",
                  WebkitBoxOrient: "vertical",
                  WebkitLineClamp: textLines,
                  overflow: "hidden",
                }
              : undefined
          }
        >
          {text}
        </div>
      )}
      {children}
      {more && <span className="tf-card__more">{more}</span>}
    </>
  );
  const cls = `tf-card${auto ? " tf-card--auto" : ""}`;
  const style = vars({ "--i": index % 3 });
  if (href)
    return (
      <SmartLink href={href} className={cls} data-rv style={style}>
        {body}
      </SmartLink>
    );
  if (onClick)
    return (
      <button type="button" onClick={onClick} className={cls} data-rv style={style}>
        {body}
      </button>
    );
  return (
    <div className={cls} data-rv style={style}>
      {body}
    </div>
  );
}

/** Check-marked list. */
export function Checks({ items }: { items: ReactNode[] }) {
  return (
    <ul className="pg-checks">
      {items.map((it, i) => (
        <li key={i}>
          <Icon name="check" size={16} />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** Label / value rows. */
export function Rows({ rows }: { rows: { label: ReactNode; value: ReactNode; key?: string }[] }) {
  return (
    <dl className="pg-rows">
      {rows.map((r, i) => (
        <div key={r.key ?? i}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Downloadable documents. */
export function DocList({ items }: { items: { title: string; meta?: string; href?: string }[] }) {
  return (
    <ul className="pg-docs">
      {items.map((d, i) => {
        const inner = (
          <>
            <span className="pg-doc__icon">
              <Icon name="doc" size={20} />
            </span>
            <span>
              <b>{d.title}</b>
              {d.meta && <small>{d.meta}</small>}
            </span>
            {d.href && (
              <span className="pg-doc__go">
                <Icon name="download" size={18} />
              </span>
            )}
          </>
        );
        return (
          <li key={`${d.title}-${i}`} data-rv style={vars({ "--i": i % 4 })}>
            {d.href ? (
              <SmartLink href={d.href} className="pg-doc">
                {inner}
              </SmartLink>
            ) : (
              <div className="pg-doc">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="pg-faq">
      {items.map((f, i) => (
        <details key={i} data-rv style={vars({ "--i": i % 4 })}>
          <summary>
            {f.q}
            <Icon name="chevronD" />
          </summary>
          <div>{f.a}</div>
        </details>
      ))}
    </div>
  );
}

/** Content + the sticky section menu on the right. */
export function SideLayout({ side, children }: { side?: ReactNode; children: ReactNode }) {
  if (!side) return <div className="pg-stack">{children}</div>;
  return (
    <div className="pg-layout">
      <div className="pg-stack">{children}</div>
      {side}
    </div>
  );
}

export type SideItem = { label: string; href: string; children?: SideItem[] };

/**
 * Section menu: groups with children fold open; the active page is highlighted.
 * ≤ 1100px (where it moves above the content) the whole menu folds into one «section: current page» button, so a
 * long list never pushes the page itself far down; desktop always shows it open (page.css, .pg-side__toggle).
 */
export function SideMenu({ title, titleHref, items, activeHref }: { title: string; titleHref?: string; items: SideItem[]; activeHref: string }) {
  const hasActive = (it: SideItem): boolean => it.href === activeHref || Boolean(it.children?.some(hasActive));
  const [open, setOpen] = useState<string | null>(() => items.find((it) => it.children?.length && hasActive(it))?.href ?? null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navId = useId();
  const findActive = (list: SideItem[]): SideItem | undefined => {
    for (const it of list) {
      if (it.href === activeHref) return it;
      const child = it.children && findActive(it.children);
      if (child) return child;
    }
    return undefined;
  };
  const current = findActive(items);
  return (
    <aside className={`pg-side${menuOpen ? " is-open" : ""}`} data-rv>
      <button type="button" className="pg-side__toggle" aria-expanded={menuOpen} aria-controls={navId} onClick={() => setMenuOpen((v) => !v)}>
        <span>
          <small>{title}</small>
          {current?.label ?? title}
        </span>
        <Icon name="chevronD" size={20} />
      </button>
      {titleHref ? (
        <Link href={titleHref} className="pg-side__title">
          {title}
        </Link>
      ) : (
        <span className="pg-side__title">{title}</span>
      )}
      <nav id={navId} aria-label={title}>
        <ul>
          {items.map((it) =>
            it.children?.length ? (
              <li key={it.href}>
                <button type="button" aria-expanded={open === it.href} onClick={() => setOpen(open === it.href ? null : it.href)}>
                  <span>{it.label}</span>
                  <Icon name="chevronR" size={16} />
                </button>
                {open === it.href && (
                  <ul>
                    {/* the group's own page first, unless it is already one of the children */}
                    {(it.children.some((c) => c.href === it.href) ? it.children : [{ label: it.label, href: it.href }, ...it.children]).map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} aria-current={c.href === activeHref ? "page" : undefined}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={it.href}>
                <Link href={it.href} aria-current={it.href === activeHref ? "page" : undefined}>
                  {it.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </nav>
    </aside>
  );
}

export function Pager({ prev, next, prevCaption, nextCaption }: { prev?: HeroLink; next?: HeroLink; prevCaption: string; nextCaption: string }) {
  if (!prev && !next) return null;
  return (
    <nav className="pg-pager" aria-label="pager">
      {prev && (
        <Link href={prev.href}>
          <small>
            <Icon name="arrowL" size={16} />
            {prevCaption}
          </small>
          <b>{prev.label}</b>
        </Link>
      )}
      {next && (
        <Link href={next.href} className="is-next">
          <small>
            {nextCaption}
            <Icon name="arrow" size={16} />
          </small>
          <b>{next.label}</b>
        </Link>
      )}
    </nav>
  );
}

/** Card-grid placeholder while a section's data loads; `wide` matches the 2-column product cards (ProductCard). */
export function GridSkeleton({ count = 6, wide }: { count?: number; wide?: boolean }) {
  return (
    <div className={`pg-skel-grid${wide ? " pg-skel-grid--wide" : ""}`} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}

/** Loading / error state of a section body. */
export function SectionStatus({ loading, onRetry }: { loading: boolean; onRetry?: () => void }) {
  return loading ? (
    <GridSkeleton />
  ) : (
    <div className="pg-error">
      <TrastbankError onRetry={onRetry} />
    </div>
  );
}

export { Icon, pad2, vars };

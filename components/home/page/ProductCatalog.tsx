"use client";

import { useMemo, useState, type ReactNode } from "react";
import { CardGrid, Chips, GridSkeleton, PageHero, PageSection, type Crumb, type Fact } from "./kit";
import ProductCard from "./ProductCard";

/* A product catalog (credits / deposits / cards) in the main page's design: the deep hero with the filter chips,
 * one white / alt section per product group with wide product cards, two per row (rate first, picture on the right). */

export type CatalogItem = {
  id: string;
  href: string;
  title: string;
  text?: string;
  image?: string;
  stats?: Fact[];
  more?: string;
};

export type CatalogGroup = { id: string; title: string; badge?: string; items: CatalogItem[] };

export function CardStats({ items }: { items: Fact[] }) {
  const shown = items.filter((s) => s.value);
  if (!shown.length) return null;
  return (
    <dl className="tf-card__stats">
      {shown.map((s, i) => (
        <div key={`${s.label}-${i}`}>
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ProductCatalog({
  crumbs,
  eyebrow,
  title,
  lead,
  tabs,
  groupsFor,
  status,
  onRetry,
  empty,
  aside,
  footnote,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  /** filter chips (the first one is active by default) */
  tabs: { id: string; label: string }[];
  /** the visible groups for a tab */
  groupsFor: (tab: string) => CatalogGroup[];
  status: "ready" | "loading" | "error";
  onRetry?: () => void;
  empty: string;
  aside?: ReactNode;
  footnote?: ReactNode;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const tab = picked && tabs.some((t) => t.id === picked) ? picked : (tabs[0]?.id ?? "all");
  const groups = useMemo(() => groupsFor(tab).filter((g) => g.items.length > 0), [groupsFor, tab]);

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        extra={tabs.length > 1 ? <Chips items={tabs} active={tab} onChange={setPicked} label={title} /> : undefined}
        aside={aside}
        status={status}
        onRetry={onRetry}
      />
      {status === "loading" ? (
        <PageSection>
          <GridSkeleton wide count={4} />
        </PageSection>
      ) : status === "ready" ? (
        groups.length ? (
          groups.map((g, gi) => (
            <PageSection key={`${tab}-${g.id}`} alt={gi % 2 === 1} side={gi % 2 ? "left" : "right"} tight={gi > 0} eyebrow={g.badge ?? eyebrow} title={g.title}>
              <CardGrid cols={2}>
                {g.items.map((p, i) => (
                  <ProductCard key={p.id} index={i} href={p.href} image={p.image} title={p.title} text={p.text} stats={p.stats} more={p.more} />
                ))}
              </CardGrid>
            </PageSection>
          ))
        ) : (
          <PageSection>
            <p className="pg-empty">{empty}</p>
          </PageSection>
        )
      ) : null}
      {status === "ready" && footnote ? (
        <PageSection tight alt>
          <p className="pg-note">{footnote}</p>
        </PageSection>
      ) : null}
    </>
  );
}

"use client";
/* eslint-disable @next/next/no-img-element -- local artwork, same as the rest of the home design (unoptimized) */

import type { ReactNode } from "react";
import { INV_BASE, INV_GROUPS, INV_ORDER, INV_OVERVIEW, INV_PAGES, invGroup, invHref, invPage } from "@/data/investorsNav";
import { PageHero, PageSection, Pager, SideLayout, SideMenu, type SideItem } from "@/components/home/page/kit";
import { invFont } from "./font";

/** The «Акционерам и инвесторам» menu: overview + the groups with their pages (the active group is open). */
export function InvSidebar({ activeSlug }: { activeSlug?: string }) {
  const items: SideItem[] = [
    { label: INV_OVERVIEW.title, href: INV_OVERVIEW.href },
    ...INV_GROUPS.map((g) => {
      const pages = INV_PAGES.filter((p) => p.group === g.id);
      return { label: g.title, href: invHref(pages[0].slug), children: pages.map((p) => ({ label: p.title, href: invHref(p.slug) })) };
    }),
  ];
  return (
    <SideMenu title="Акционерам и инвесторам" titleHref={INV_BASE} items={items} activeHref={activeSlug ? invHref(activeSlug) : INV_BASE} />
  );
}

/**
 * One «Акционерам и инвесторам» page in the main page's design: the deep hero (crumbs, group, title, subtitle,
 * the 3D picture), the body in a white section with the section menu, prev / next. Rendered inside PageShell + PageRoot.
 */
export default function InvestorsLayout({ slug, children }: { slug: string; children: ReactNode }) {
  const page = invPage(slug);
  if (!page) return null;
  const group = invGroup(page.group);
  const idx = INV_ORDER.findIndex((p) => p.href === invHref(slug));
  const toLink = (p?: { title: string; href: string }) => (p ? { label: p.title, href: p.href } : undefined);
  const firstOfGroup = INV_PAGES.find((p) => p.group === page.group)!;

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Главная", href: "/" },
          { label: "Акционерам и инвесторам", href: INV_BASE },
          { label: group.title, href: invHref(firstOfGroup.slug) },
          { label: page.title },
        ]}
        eyebrow={group.title}
        title={page.title}
        lead={page.subtitle}
        aside={
          <aside className="tf-links pg-hero-media">
            <img src={page.art.src} alt="" />
          </aside>
        }
      />
      <PageSection tight>
        <SideLayout side={<InvSidebar activeSlug={slug} />}>
          <div className={`${invFont.className} inv-body`} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {children}
          </div>
          <Pager
            prev={toLink(idx > 0 ? INV_ORDER[idx - 1] : undefined)}
            next={toLink(idx < INV_ORDER.length - 1 ? INV_ORDER[idx + 1] : undefined)}
            prevCaption="Предыдущий раздел"
            nextCaption="Следующий раздел"
          />
        </SideLayout>
      </PageSection>
    </>
  );
}

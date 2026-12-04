"use client";
/* eslint-disable @next/next/no-img-element -- local artwork, same as the rest of the home design (unoptimized) */

import type { ReactNode } from "react";
import { INV_BASE, INV_GROUPS, invHref } from "@/data/investorsNav";
import { PageHero, PageSection, Pager, SideLayout, SideMenu, type SideItem } from "@/components/home/page/kit";
import { invFont } from "./font";
import { useInvTexts } from "./useInvTexts";
import { useSiteImages } from "@/components/SiteImagesProvider";

/** The «Акционерам и инвесторам» menu: overview + the groups with their pages (the active group is open). */
export function InvSidebar({ activeSlug }: { activeSlug?: string }) {
  const { ui, groupTitle, pages, overviewLink } = useInvTexts();
  const items: SideItem[] = [
    { label: overviewLink.title, href: overviewLink.href },
    ...INV_GROUPS.map((g) => {
      const list = pages.filter((p) => p.group === g.id);
      return { label: groupTitle(g.id), href: invHref(list[0].slug), children: list.map((p) => ({ label: p.title, href: invHref(p.slug) })) };
    }),
  ];
  return <SideMenu title={ui.sectionTitle} titleHref={INV_BASE} items={items} activeHref={activeSlug ? invHref(activeSlug) : INV_BASE} />;
}

/**
 * One «Акционерам и инвесторам» page in the main page's design: the deep hero (crumbs, group, title, subtitle,
 * the 3D picture), the body in a white section with the section menu, prev / next. Rendered inside PageShell + PageRoot.
 * Texts come from the CMS (`investors.nav`, `investors.ui`) in the current language.
 */
export default function InvestorsLayout({ slug, children }: { slug: string; children: ReactNode }) {
  const { ui, groupTitle, page: pageOf, pages, order } = useInvTexts();
  const siteImage = useSiteImages();
  const page = pageOf(slug);
  if (!page) return null;
  const picture = siteImage(page.art.src);
  const group = groupTitle(page.group);
  const idx = order.findIndex((p) => p.href === invHref(slug));
  const toLink = (p?: { title: string; href: string }) => (p ? { label: p.title, href: p.href } : undefined);
  const firstOfGroup = pages.find((p) => p.group === page.group)!;

  return (
    <>
      <PageHero
        crumbs={[
          { label: ui.home, href: "/" },
          { label: ui.sectionTitle, href: INV_BASE },
          { label: group, href: invHref(firstOfGroup.slug) },
          { label: page.title },
        ]}
        eyebrow={group}
        title={page.title}
        lead={page.subtitle}
        aside={
          picture ? (
            <aside className="tf-links pg-hero-media">
              <img src={picture} alt="" />
            </aside>
          ) : undefined
        }
      />
      <PageSection tight>
        <SideLayout side={<InvSidebar activeSlug={slug} />}>
          <div className={`${invFont.className} inv-body`} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {children}
          </div>
          <Pager
            prev={toLink(idx > 0 ? order[idx - 1] : undefined)}
            next={toLink(idx < order.length - 1 ? order[idx + 1] : undefined)}
            prevCaption={ui.prev}
            nextCaption={ui.next}
          />
        </SideLayout>
      </PageSection>
    </>
  );
}

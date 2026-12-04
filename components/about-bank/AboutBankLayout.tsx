"use client";
/* eslint-disable @next/next/no-img-element -- local artwork, same as the rest of the home design (unoptimized) */

import type { ReactNode } from "react";
import { AB_BASE, AB_GROUPS, AB_PAGES, abGroup, abHref, abPage } from "@/data/aboutBank";
import { PageHero, PageSection, Pager, QuickLinks, SideLayout, SideMenu, type SideItem } from "@/components/home/page/kit";
import { abFont } from "./font";
import { useSiteImages } from "@/components/SiteImagesProvider";

/** The «О банке» menu: overview + the groups with their pages (the active group is open). */
export function AbSidebar({ activeSlug }: { activeSlug?: string }) {
  const items: SideItem[] = [
    { label: "Обзор раздела", href: AB_BASE },
    ...AB_GROUPS.map((g) => {
      const pages = AB_PAGES.filter((p) => p.group === g.id);
      return { label: g.title, href: abHref(pages[0].slug), children: pages.map((p) => ({ label: p.title, href: abHref(p.slug) })) };
    }),
  ];
  return <SideMenu title="О банке" titleHref={AB_BASE} items={items} activeHref={activeSlug ? abHref(activeSlug) : AB_BASE} />;
}

const ORDER = AB_PAGES.map((p) => ({ label: p.title, href: abHref(p.slug) }));

/**
 * One «О банке» page in the main page's design: the deep hero (crumbs, group, title, subtitle, the group's pages as
 * quick links or the page picture), the body in a white section with the section menu on the right, prev / next.
 * Rendered inside PageShell + PageRoot (AboutBankRoute).
 */
export default function AboutBankLayout({ slug, children }: { slug: string; children: ReactNode }) {
  const siteImage = useSiteImages();
  const page = abPage(slug);
  if (!page) return null;
  const group = abGroup(page.group);
  const siblings = AB_PAGES.filter((p) => p.group === page.group);
  const idx = ORDER.findIndex((p) => p.href === abHref(slug));
  const prev = idx > 0 ? ORDER[idx - 1] : { label: "Обзор раздела", href: AB_BASE };
  const next = idx < ORDER.length - 1 ? ORDER[idx + 1] : undefined;

  const picture = "picture" in page.art ? siteImage(page.art.picture) : "";
  const aside =
    "picture" in page.art ? (
      picture ? (
        <aside className="tf-links pg-hero-media">
          <img src={picture} alt="" />
        </aside>
      ) : undefined
    ) : siblings.length > 1 ? (
      <QuickLinks title={group.title} items={siblings.map((p) => ({ id: p.slug, label: p.title, href: abHref(p.slug) }))} />
    ) : undefined;

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Главная", href: "/" },
          { label: "О банке", href: AB_BASE },
          { label: group.title, href: abHref(siblings[0].slug) },
          { label: page.title },
        ]}
        eyebrow={group.title}
        title={page.title}
        lead={page.subtitle}
        aside={aside}
      />
      <PageSection tight>
        <SideLayout side={<AbSidebar activeSlug={slug} />}>
          <div className={`${abFont.className} ab-body`}>{children}</div>
          <Pager prev={prev} next={next} prevCaption="Предыдущий раздел" nextCaption="Следующий раздел" />
        </SideLayout>
      </PageSection>
    </>
  );
}

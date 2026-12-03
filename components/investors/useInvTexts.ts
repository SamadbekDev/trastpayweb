"use client";

import { useMemo } from "react";
import { usePageSection } from "@/components/content/PageSectionData";
import { INV_BASE, INV_GROUPS, INV_PAGES, invHref, type InvGroupId, type InvPage } from "@/data/investorsNav";

/** Captions until dashboard-api has added `investors.ui` to the stored content (it does so on start). */
const UI_RU = { home: "Главная", sectionTitle: "Акционерам и инвесторам", prev: "Предыдущий раздел", next: "Следующий раздел" };

/**
 * «Акционерам и инвесторам» texts of the current language from the CMS (`investors.nav / ui / pageTexts / overview`).
 * The page structure (slugs, groups, hero pictures) stays in data/investorsNav.ts; its Russian titles are only the
 * fallback for a page the CMS does not list.
 */
export function useInvTexts() {
  const { nav, ui, pageTexts, overview } = usePageSection("investors");
  return useMemo(() => {
    const groupTitle = (id: InvGroupId) => nav?.groups?.find((g) => g.id === id)?.title || INV_GROUPS.find((g) => g.id === id)!.title;
    const page = (slug: string): (InvPage & { title: string; subtitle: string }) | undefined => {
      const p = INV_PAGES.find((x) => x.slug === slug);
      if (!p) return undefined;
      const t = nav?.pages?.find((x) => x.id === slug);
      return { ...p, title: t?.title || p.title, subtitle: t?.subtitle || p.subtitle };
    };
    const pages = INV_PAGES.map((p) => page(p.slug)!);
    const overviewLink = { title: nav?.overviewTitle || "Обзор для инвесторов", href: INV_BASE };
    /** Reading order of «Предыдущий / Следующий раздел»: overview, then the 14 pages. */
    const order = [overviewLink, ...pages.map((p) => ({ title: p.title, href: invHref(p.slug) }))];
    return { ui: ui ?? UI_RU, pageTexts, overview, groupTitle, page, pages, overviewLink, order };
  }, [nav, ui, pageTexts, overview]);
}

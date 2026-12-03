/**
 * Factory for catch-all routes that serve migrated pages of a section:
 *
 *   // app/aktsioneram/[...slug]/page.tsx
 *   const r = legacyRoute("aktsioneram");
 *   export const dynamic = "force-dynamic";
 *   export const generateMetadata = r.generateMetadata;
 *   export default r.Page;
 *
 * Rendered per request (like «/»): the CMS header / footer config is loaded on the server next to the page.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getHomePageConfig } from "@/api/pageService";
import { LegacySectionView } from "@/components/content/LegacySectionView";
import { LEGACY_PAGES, getLegacyPage, legacyKeyByPath, sectionAllKeys } from "@/data/legacy/content";
import { findSection, inSection, type LegacySection } from "@/data/legacy/sections";
import type { HomePageConfig } from "@/types/pageConfig";

type Params = { params: Promise<{ slug: string[] }> };

export function resolveLegacy(section: LegacySection, slug: string[]) {
  const path = `${section.base}/${slug.map(decodeURIComponent).join("/")}`;
  const key = legacyKeyByPath(path);
  const page = key ? getLegacyPage(key) : undefined;
  return key && page && inSection(section, key, page) ? { key, page, path } : null;
}

/** CMS config of «/» (header / footer) for a server page; `null` when the CMS is unavailable. */
export async function loadHomeConfig(): Promise<HomePageConfig | null> {
  const [home] = await Promise.allSettled([getHomePageConfig()]);
  return home.status === "fulfilled" ? home.value : null;
}

export function legacyRoute(sectionId: string, extras?: Record<string, { before?: ReactNode; after?: ReactNode }>) {
  const section = findSection(sectionId);
  return {
    /** every migrated page of the section as catch-all params (sitemaps, the business section's own route) */
    staticParams: () =>
      sectionAllKeys(section).map((k) => ({ slug: LEGACY_PAGES[k].path!.slice(section.base.length + 1).split("/") })),
    generateMetadata: async ({ params }: Params): Promise<Metadata> => {
      const found = resolveLegacy(section, (await params).slug);
      if (!found) return {};
      return {
        title: found.page.title,
        description: `${found.page.title} — ${section.title}, ЧАБ «Трастбанк».`,
        alternates: { canonical: found.page.path ?? found.path },
      };
    },
    Page: async function LegacyPageRoute({ params }: Params) {
      const found = resolveLegacy(section, (await params).slug);
      if (!found) notFound();
      const initialConfig = await loadHomeConfig();
      const extra = extras?.[found.page.path ?? ""];
      return (
        <LegacySectionView
          section={section}
          pageKey={found.key}
          initialConfig={initialConfig}
          before={extra?.before}
          after={extra?.after}
        />
      );
    },
  };
}

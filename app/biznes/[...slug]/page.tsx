import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/home/PageShell";
import { PageRoot, PageSection } from "@/components/home/page/kit";
import ProductDetailTemplate from "@/components/templates/ProductDetailTemplate";
import { ContentBlocks } from "@/components/content/ContentBlocks";
import { legacyRoute, loadHomeConfig, resolveLegacy } from "@/components/content/legacyRoute";
import { loadLocalizedSection } from "@/components/content/loadPageSection";
import { findSection } from "@/data/legacy/sections";
import ByLang from "@/components/i18n/ByLang";
import { RussianOnlyNote } from "@/components/content/LegacySectionView";
import { getLegacyPageIn } from "@/data/legacy/content";
import { tr } from "@/i18n/tr";
import { CORPORATE_DICT } from "@/i18n/dict/corporate";
import type { Language } from "@/types/pageConfig";

/**
 * /biznes/<product>: curated product template when the CMS has one (section «business», `details`),
 * otherwise the page migrated from the old trustbank.uz. Curated pages also show the
 * full conditions from the old site below the template.
 */
const section = findSection("biznes");
const legacy = legacyRoute("biznes");

type Params = { params: Promise<{ slug: string[] }> };

/** The curated product page of /biznes/<slug> (Russian copy — metadata and the route lookup). */
async function findDetail(slug: string[]) {
  if (slug.length !== 1) return undefined;
  const business = await loadLocalizedSection("business");
  return business?.details.find((d) => d.slug === slug[0]);
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const detail = await findDetail(slug);
  if (detail)
    return {
      title: detail.title,
      description: `${detail.title} — корпоративным клиентам ЧАБ «Трастбанк».`,
      alternates: { canonical: `/biznes/${slug[0]}` },
    };
  return legacy.generateMetadata({ params });
}

/** Full conditions of a curated product, as published on the old site (in the given language). */
function conditions(key: string, lang: Language) {
  const { page, fallback } = getLegacyPageIn(key, lang)!;
  return (
    <PageSection id="usloviya" eyebrow={tr(lang, "Корпоративным клиентам", CORPORATE_DICT)} title={tr(lang, "Подробные условия", CORPORATE_DICT)}>
      <div className="pg-stack">
        {fallback ? <RussianOnlyNote lang={lang} /> : null}
        <div className="pg-panel" data-rv>
          <ContentBlocks blocks={page.blocks} lang={lang} />
        </div>
      </div>
    </PageSection>
  );
}

export default async function BusinessDetailPage({ params }: Params) {
  const { slug } = await params;
  const detail = await findDetail(slug);
  const migrated = resolveLegacy(section, slug);

  if (detail) {
    const initialConfig = await loadHomeConfig();
    return (
      <PageShell initialConfig={initialConfig} fallback>
        <PageRoot prefix="bz">
          <ProductDetailTemplate slug={detail.slug} />
          {migrated ? (
            <ByLang ru={conditions(migrated.key, "ru")} uz={conditions(migrated.key, "uz")} en={conditions(migrated.key, "en")} />
          ) : null}
        </PageRoot>
      </PageShell>
    );
  }

  if (!migrated) notFound();
  return legacy.Page({ params });
}

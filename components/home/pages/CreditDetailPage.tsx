"use client";

import Link from "next/link";
import { useMemo } from "react";
import CreditPage from "@/components/credits/CreditPage";
import { withCreditDefaults } from "@/components/credits/creditContent";
import { pickText, useLang } from "@/hooks/useLang";
import { useCreditDetail, useCreditsPageConfig } from "@/hooks/useCreditsPageConfig";
import { mergeMicroPage } from "@/mock/microCreditPage";
import type { CreditDetailConfig, CreditsPageConfig } from "@/types/credits";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage from "../page/StaticPage";
import { GridSkeleton, Icon, PageHero, PageSection } from "../page/kit";

function isMicroProduct(product: { template?: string; groupId?: string } | undefined) {
  return product?.template === "micro" || product?.groupId === "micro";
}

/** /kredity/[id] in the main page's design (one kit layout for every template: mortgage / auto / micro / standard). */
export default function CreditDetailPage({
  id,
  initialConfig,
  initialDetail,
  initialCatalog,
}: {
  id: string;
  initialConfig: HomePageConfig | null;
  initialDetail: CreditDetailConfig | null;
  initialCatalog: CreditsPageConfig | null;
}) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="cr">
      <Credit id={id} initialDetail={initialDetail} initialCatalog={initialCatalog} />
    </StaticPage>
  );
}

function Credit({ id, initialDetail, initialCatalog }: { id: string; initialDetail: CreditDetailConfig | null; initialCatalog: CreditsPageConfig | null }) {
  const lang = useLang();
  const { config: catalog } = useCreditsPageConfig(initialCatalog);
  const { detail, loading, notFound, refetch } = useCreditDetail(id, initialDetail);
  const home = pickText(lang, "Главная", "Bosh sahifa", "Home");
  const loans = pickText(lang, "Кредиты", "Kreditlar", "Loans");

  /* CMS template page + the product's defaults and translations (components/credits/creditContent.ts) */
  const merged = useMemo(() => {
    if (!detail?.page || !detail.product) return null;
    const micro = isMicroProduct(detail.product) || detail.page.template === "micro";
    return withCreditDefaults(micro ? { ...detail, page: mergeMicroPage(detail.page) } : detail, catalog);
  }, [detail, catalog]);
  const page = merged?.page ?? detail?.page;

  if (!page) {
    if (loading || (!detail && !notFound)) {
      return (
        <>
          <PageHero crumbs={[{ label: home, href: "/" }, { label: loans, href: "/kredity" }]} eyebrow={loans} status={loading ? "loading" : "error"} onRetry={refetch} />
          {loading ? (
            <PageSection>
              <GridSkeleton count={3} />
            </PageSection>
          ) : null}
        </>
      );
    }
    return (
      <PageHero
        crumbs={[{ label: home, href: "/" }, { label: loans, href: "/kredity" }]}
        eyebrow={loans}
        title={pickText(lang, "Такого кредита нет в каталоге", "Katalogda bunday kredit yo‘q", "This loan is not in the catalog")}
        cta={
          <Link href="/kredity" className="tb-btn tb-btn--sun">
            {pickText(lang, "Все кредиты", "Barcha kreditlar", "All loans")}
            <Icon name="arrow" className="tb-arrow" />
          </Link>
        }
      />
    );
  }

  const base = merged?.product ?? detail?.product;
  const product = base && isMicroProduct(base) ? { ...base, template: "micro" as const } : base;
  return <CreditPage page={page} product={product} image={page.heroImage} />;
}

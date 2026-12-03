"use client";

import { useCallback } from "react";
import CreditPage from "./CreditPage";
import StaticPage from "@/components/home/page/StaticPage";
import { GridSkeleton, PageHero, PageSection } from "@/components/home/page/kit";
import { pickText, useLang } from "@/hooks/useLang";
import { useInitialData } from "@/hooks/useInitialData";
import type { HomePageConfig } from "@/types/pageConfig";
import type { AutoBrandSlug } from "./autoBrands";
import { loadBrandCredit, type BrandCredit } from "./brandCredit";

/** The car-loan page of a brand (/kredity/chevrolet …) in the main page's design; server data first. */
export default function BrandCreditPage({
  brand,
  initialConfig,
  initialCredit,
}: {
  brand: AutoBrandSlug;
  initialConfig: HomePageConfig | null;
  initialCredit: BrandCredit | null;
}) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="cr">
      <Brand brand={brand} initial={initialCredit} />
    </StaticPage>
  );
}

function Brand({ brand, initial }: { brand: AutoBrandSlug; initial: BrandCredit | null }) {
  const lang = useLang();
  const fetcher = useCallback(async () => {
    const data = await loadBrandCredit(brand);
    if (!data) throw new Error("Failed to load brand credit");
    return data;
  }, [brand]);
  const { data, loading, refetch } = useInitialData(initial, fetcher, { key: brand, errorMessage: "Failed to load brand credit" });

  if (!data) {
    const loans = pickText(lang, "Кредиты", "Kreditlar", "Loans");
    return (
      <>
        <PageHero
          crumbs={[{ label: pickText(lang, "Главная", "Bosh sahifa", "Home"), href: "/" }, { label: loans, href: "/kredity" }]}
          eyebrow={loans}
          status={loading ? "loading" : "error"}
          onRetry={refetch}
        />
        {loading ? (
          <PageSection>
            <GridSkeleton count={3} />
          </PageSection>
        ) : null}
      </>
    );
  }

  return <CreditPage page={data.page} product={data.product} image={data.image} />;
}

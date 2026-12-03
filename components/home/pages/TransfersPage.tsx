"use client";

import TransfersPageView from "@/components/transfers/TransfersPageView";
import { pickText, useLang } from "@/hooks/useLang";
import useTransfersPageConfig from "@/hooks/useTransfersPageConfig";
import type { HomePageConfig } from "@/types/pageConfig";
import type { TransfersPageConfig } from "@/types/transfers";
import StaticPage from "../page/StaticPage";
import { GridSkeleton, PageHero, PageSection } from "../page/kit";

/** /perevody — international money transfers (CMS) in the main page's design. */
export default function TransfersPage({
  initialConfig,
  initialTransfers,
}: {
  initialConfig: HomePageConfig | null;
  initialTransfers: TransfersPageConfig | null;
}) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="tr">
      <Transfers initial={initialTransfers} />
    </StaticPage>
  );
}

function Transfers({ initial }: { initial: TransfersPageConfig | null }) {
  const lang = useLang();
  const { config, loading, refetch } = useTransfersPageConfig(initial);
  if (config) return <TransfersPageView config={config} />;
  return (
    <>
      <PageHero
        crumbs={[{ label: pickText(lang, "Главная", "Bosh sahifa", "Home"), href: "/" }]}
        eyebrow={pickText(lang, "Денежные переводы", "Pul o‘tkazmalari", "Money transfers")}
        status={loading ? "loading" : "error"}
        onRetry={() => void refetch()}
      />
      {loading ? (
        <PageSection>
          <GridSkeleton count={3} />
        </PageSection>
      ) : null}
    </>
  );
}

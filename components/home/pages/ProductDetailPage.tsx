"use client";

import { useCallback } from "react";
import { getCardById, getDepositById } from "@/api/pageService";
import CardDetailView from "@/components/cards/CardDetailView";
import DepositDetailView from "@/components/deposits/DepositDetailView";
import { pickText, useLang } from "@/hooks/useLang";
import { useInitialData } from "@/hooks/useInitialData";
import type { CardDetailPageConfig } from "@/types/cards";
import type { DepositDetailPageConfig } from "@/types/deposits";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage from "../page/StaticPage";
import { GridSkeleton, PageHero, PageSection } from "../page/kit";

/* /vklady/[id] and /karty/[id] in the main page's design: server data first, the client refetches only when the
 * server could not load it (skeleton while loading, TrastbankError with retry on failure). */

function Pending({ loading, onRetry, eyebrow }: { loading: boolean; onRetry: () => void; eyebrow: string }) {
  const lang = useLang();
  return (
    <>
      <PageHero
        crumbs={[{ label: pickText(lang, "Главная", "Bosh sahifa", "Home"), href: "/" }]}
        eyebrow={eyebrow}
        status={loading ? "loading" : "error"}
        onRetry={onRetry}
      />
      {loading ? (
        <PageSection>
          <GridSkeleton count={3} />
        </PageSection>
      ) : null}
    </>
  );
}

function Deposit({ id, initial }: { id: string; initial: DepositDetailPageConfig | null }) {
  const lang = useLang();
  const fetcher = useCallback(() => getDepositById(id), [id]);
  const { data, loading, refetch } = useInitialData(initial, fetcher, { key: id, errorMessage: "Failed to load deposit" });
  if (!data) return <Pending loading={loading} onRetry={refetch} eyebrow={pickText(lang, "Вклады", "Omonatlar", "Deposits")} />;
  return <DepositDetailView config={data} />;
}

function Card({ id, initial }: { id: string; initial: CardDetailPageConfig | null }) {
  const lang = useLang();
  const fetcher = useCallback(() => getCardById(id), [id]);
  const { data, loading, refetch } = useInitialData(initial, fetcher, { key: id, errorMessage: "Failed to load card" });
  if (!data) return <Pending loading={loading} onRetry={refetch} eyebrow={pickText(lang, "Карты", "Kartalar", "Cards")} />;
  return <CardDetailView config={data} />;
}

export function DepositDetailPage({
  id,
  initialConfig,
  initialDeposit,
}: {
  id: string;
  initialConfig: HomePageConfig | null;
  initialDeposit: DepositDetailPageConfig | null;
}) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="dp">
      <Deposit id={id} initial={initialDeposit} />
    </StaticPage>
  );
}

export function CardDetailPage({
  id,
  initialConfig,
  initialCard,
}: {
  id: string;
  initialConfig: HomePageConfig | null;
  initialCard: CardDetailPageConfig | null;
}) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="cd">
      <Card id={id} initial={initialCard} />
    </StaticPage>
  );
}

"use client";

import { useCallback, useMemo } from "react";
import { pickText, useLang } from "@/hooks/useLang";
import useCardsPageConfig from "@/hooks/useCardsPageConfig";
import type { CardsPageConfig } from "@/types/cards";
import type { HomePageConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import StaticPage from "../page/StaticPage";
import ProductCatalog, { type CatalogGroup } from "../page/ProductCatalog";
import { CARD_CATEGORY_LABELS, categoryTabs, moreLabel, statLabels } from "../page/catalogText";

/** /karty — the cards catalog (CMS) in the main page's design. */
export default function CardsPage({
  initialConfig,
  initialCards,
}: {
  initialConfig: HomePageConfig | null;
  initialCards: CardsPageConfig | null;
}) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="cd">
      <Cards initial={initialCards} />
    </StaticPage>
  );
}

function Cards({ initial }: { initial: CardsPageConfig | null }) {
  const lang = useLang();
  const { config, loading, refetch } = useCardsPageConfig(initial);
  const t = useCallback((v: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(v, lang), [lang]);
  const title = config ? t(config.title) : pickText(lang, "Карты", "Kartalar", "Cards");

  const labels = useMemo(() => statLabels(lang, "card"), [lang]);

  const groupsFor = useCallback(
    (tab: string): CatalogGroup[] => {
      if (!config) return [];
      const filter = tab || "all";
      return config.groups.map((g) => ({
        id: g.id,
        title: t(g.title),
        badge: t(g.badge) || undefined,
        items: config.products
          .filter((p) => p.groupId === g.id && (filter === "all" || p.category === filter))
          .map((p) => ({
            id: p.id,
            href: `/karty/${p.id}`,
            title: t(p.title),
            text: t(p.description),
            image: p.image?.trim() ? getMediaUrl(p.image) : undefined,
            more: moreLabel(lang),
            stats: [
              { value: t(p.rate), label: labels.rate },
              { value: t(p.amount), label: labels.amount },
              { value: t(p.term), label: labels.term },
            ],
          })),
      }));
    },
    [config, t, lang, labels]
  );

  return (
    <ProductCatalog
      crumbs={[{ label: pickText(lang, "Главная", "Bosh sahifa", "Home"), href: "/" }, { label: title }]}
      eyebrow={pickText(lang, "Частным лицам", "Jismoniy shaxslarga", "Individuals")}
      title={title}
      lead={pickText(
        lang,
        "Дебетовые карты UzCard, Humo и Visa, виртуальные карты в приложении — сравните условия и оформите онлайн.",
        "UzCard, Humo va Visa debet kartalari, ilovadagi virtual kartalar — shartlarni solishtiring va onlayn rasmiylashtiring.",
        "UzCard, Humo and Visa debit cards and virtual cards in the app — compare the terms and apply online."
      )}
      tabs={config ? categoryTabs(lang, config.products.map((p) => p.category), CARD_CATEGORY_LABELS) : []}
      groupsFor={groupsFor}
      status={config ? "ready" : loading ? "loading" : "error"}
      onRetry={refetch}
      empty={pickText(lang, "В этой категории пока нет карт.", "Bu toifada kartalar yo‘q.", "No cards in this category yet.")}
    />
  );
}

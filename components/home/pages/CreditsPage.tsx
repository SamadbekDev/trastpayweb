"use client";

import { useCallback, useMemo } from "react";
import { pickText, useLang } from "@/hooks/useLang";
import useCreditsPageConfig from "@/hooks/useCreditsPageConfig";
import { creditProductImage } from "@/components/credits/productImages";
import type { CreditsPageConfig } from "@/types/credits";
import type { HomePageConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import StaticPage from "../page/StaticPage";
import ProductCatalog, { type CatalogGroup } from "../page/ProductCatalog";
import { moreLabel, statLabels } from "../page/catalogText";

/** /kredity — the credits catalog (CMS) in the main page's design. */
export default function CreditsPage({
  initialConfig,
  initialCredits,
}: {
  initialConfig: HomePageConfig | null;
  initialCredits: CreditsPageConfig | null;
}) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="cr">
      <Credits initial={initialCredits} />
    </StaticPage>
  );
}

function Credits({ initial }: { initial: CreditsPageConfig | null }) {
  const lang = useLang();
  const { config, loading, refetch } = useCreditsPageConfig(initial);
  const t = useCallback((v: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(v, lang), [lang]);
  const title = config ? t(config.title) : pickText(lang, "Кредиты", "Kreditlar", "Loans");

  const labels = useMemo(() => statLabels(lang, "credit"), [lang]);

  const groupsFor = useCallback(
    (tab: string): CatalogGroup[] => {
      if (!config) return [];
      return config.groups
        .filter((g) => tab === "all" || g.id === tab)
        .map((g) => ({
          id: g.id,
          title: t(g.title),
          items: config.products
            .filter((p) => p.groupId === g.id)
            .map((p) => {
              const image = creditProductImage(p);
              return {
                id: p.id,
                href: `/kredity/${p.id}`,
                title: t(p.title),
                text: t(p.description),
                image: image ? getMediaUrl(image) : undefined,
                more: moreLabel(lang),
                stats: [
                  { value: t(p.rate), label: labels.rate },
                  { value: t(p.amount), label: labels.amount },
                  { value: t(p.term), label: labels.term },
                ],
              };
            }),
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
        "Автокредиты, ипотека, микрозаймы и потребительские кредиты — сравните ставки, суммы и сроки и оформите заявку онлайн.",
        "Avtokreditlar, ipoteka, mikroqarzlar va iste'mol kreditlari — stavkalar, summalar va muddatlarni solishtiring va onlayn ariza bering.",
        "Car loans, mortgages, microloans and consumer loans — compare rates, amounts and terms and apply online."
      )}
      tabs={config?.tabs.map((tb) => ({ id: tb.id, label: t(tb.label) })) ?? []}
      groupsFor={groupsFor}
      status={config ? "ready" : loading ? "loading" : "error"}
      onRetry={refetch}
      empty={pickText(lang, "В этой категории пока нет кредитов.", "Bu toifada kreditlar yo‘q.", "No loans in this category yet.")}
      footnote={config ? [t(config.footerNote), t(config.footerSource)].filter(Boolean).join(" · ") : undefined}
    />
  );
}

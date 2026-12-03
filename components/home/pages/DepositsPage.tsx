"use client";

import { useCallback, useMemo } from "react";
import { pickText, useLang } from "@/hooks/useLang";
import useDepositsPageConfig from "@/hooks/useDepositsPageConfig";
import type { DepositsPageConfig } from "@/types/deposits";
import type { HomePageConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import StaticPage from "../page/StaticPage";
import ProductCatalog, { type CatalogGroup } from "../page/ProductCatalog";
import { DEPOSIT_CATEGORY_LABELS, categoryTabs, moreLabel, statLabels } from "../page/catalogText";

/** /vklady — the deposits catalog (CMS) in the main page's design. */
export default function DepositsPage({
  initialConfig,
  initialDeposits,
}: {
  initialConfig: HomePageConfig | null;
  initialDeposits: DepositsPageConfig | null;
}) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="dp">
      <Deposits initial={initialDeposits} />
    </StaticPage>
  );
}

function Deposits({ initial }: { initial: DepositsPageConfig | null }) {
  const lang = useLang();
  const { config, loading, refetch } = useDepositsPageConfig(initial);
  const t = useCallback((v: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(v, lang), [lang]);
  const title = config ? t(config.title) : pickText(lang, "Вклады", "Omonatlar", "Deposits");

  const labels = useMemo(() => statLabels(lang, "deposit"), [lang]);

  const groupsFor = useCallback(
    (tab: string): CatalogGroup[] => {
      if (!config) return [];
      const filter = tab || "all";
      return config.groups
        .filter((g) => filter === "all" || g.category === filter)
        .map((g) => ({
          id: g.id,
          title: t(g.title),
          badge: t(g.badge) || undefined,
          items: config.products
            .filter((p) => p.category === g.category)
            .map((p) => ({
              id: p.id,
              href: `/vklady/${p.id}`,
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
        "Сумовые и валютные вклады, онлайн-открытие в приложении — выберите ставку, срок и условия пополнения.",
        "So‘mdagi va valyutadagi omonatlar, ilovada onlayn ochish — stavka, muddat va to‘ldirish shartlarini tanlang.",
        "Sum and foreign-currency deposits, opened online in the app — choose the rate, term and top-up terms."
      )}
      tabs={config ? categoryTabs(lang, config.products.map((p) => p.category), DEPOSIT_CATEGORY_LABELS) : []}
      groupsFor={groupsFor}
      status={config ? "ready" : loading ? "loading" : "error"}
      onRetry={refetch}
      empty={pickText(lang, "В этой категории пока нет вкладов.", "Bu toifada omonatlar yo‘q.", "No deposits in this category yet.")}
    />
  );
}

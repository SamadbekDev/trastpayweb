"use client";

import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import TariffsHero from "@/components/tariffs/TariffsHero";
import TariffsGrid from "@/components/tariffs/TariffsGrid";
import { TrastbankError } from "@/components/PageStatus";
import useTariffsPageConfig from "@/hooks/useTariffsPageConfig";
import {
  TariffAudience,
  TariffsAudienceContent,
  TariffsAudienceView,
  TariffsPageConfig,
} from "@/types/tariffs";
import { Language } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";

function resolveAudience(
  data: TariffsAudienceContent,
  lang: Language
): TariffsAudienceView {
  return {
    title: getLocalizedText(data.title, lang),
    description: getLocalizedText(data.description, lang),
    quickLinksTitle: getLocalizedText(data.quickLinksTitle, lang),
    sectionTitle: getLocalizedText(data.sectionTitle, lang),
    sectionHint: getLocalizedText(data.sectionHint, lang),
    quickLinks: data.quickLinks.map((link) => ({
      id: link.id,
      label: getLocalizedText(link.label, lang),
      href: link.href,
    })),
    cards: data.cards.map((card) => ({
      id: card.id,
      title: getLocalizedText(card.title, lang),
      href: card.href,
    })),
  };
}

function TariffsSkeleton() {
  return (
    <div className="bg-[#FAFAFA]">
      <div className="h-7 w-full bg-[#FAFAFA]" aria-hidden />
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-10 sm:px-8 lg:px-[120px]">
        <div className="h-[240px] w-full rounded-[24px] bg-[#EEF2F8] animate-pulse" />
      </div>
      <div className="w-full bg-[#F6F8FC] py-10">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-[176px] rounded-[18px] border border-[#E7EAF0] bg-white p-6"
            >
              <div className="h-6 w-3/4 rounded-lg bg-[#EEF2F7] animate-pulse" />
              <div className="mt-3 h-4 w-1/2 rounded-lg bg-[#F2F5FA] animate-pulse" />
              <div className="mt-10 h-4 w-28 rounded-lg bg-[#E8F0FE] animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TariffsContent({
  initialAudience = "individual",
  initialConfig,
}: {
  initialAudience?: TariffAudience;
  initialConfig?: TariffsPageConfig | null;
}) {
  const { i18n } = useTranslation();
  const lang =
    (i18n.language?.split("-")[0].toLowerCase() as Language) || "ru";
  const { config, loading, error, refetch } =
    useTariffsPageConfig(initialConfig);
  const [audience, setAudience] = useState<TariffAudience>(initialAudience);

  const content = useMemo(() => {
    if (!config) return null;
    return resolveAudience(config[audience], lang);
  }, [audience, config, lang]);

  const detailLinkLabel = useMemo(() => {
    if (!config) return "";
    return getLocalizedText(config.detailLinkLabel, lang);
  }, [config, lang]);

  if (loading && !config) {
    return <TariffsSkeleton />;
  }

  if (!config || !content) {
    return (
      <div className="flex min-h-[50vh] w-full items-center justify-center bg-[#FAFAFA] p-4">
        <TrastbankError onRetry={refetch} />
        {error ? <span className="sr-only">{error.message}</span> : null}
      </div>
    );
  }

  return (
    <div className="tariff-panel-enter bg-[#FAFAFA]">
      <div className="h-7 w-full bg-[#FAFAFA]" aria-hidden />
      <TariffsHero
        audience={audience}
        content={content}
        onAudienceChange={setAudience}
      />
      <div key={`${audience}-${lang}`} className="tariff-panel-enter relative">
        <TariffsGrid content={content} detailLinkLabel={detailLinkLabel} />
      </div>
    </div>
  );
}

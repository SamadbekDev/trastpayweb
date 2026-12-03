"use client";

import BranchesMapSection from "@/components/branches/BranchesMapSection";
import OfficesDirectory from "@/components/content/OfficesDirectory";
import { pickText, useLang } from "@/hooks/useLang";
import useOfficesPageConfig from "@/hooks/useOfficesPageConfig";
import type { OfficesPageConfig } from "@/types/deposits";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage from "../page/StaticPage";
import { GridSkeleton, HeroFacts, PageHero, PageSection } from "../page/kit";

/** /filialy — offices and ATMs on the map + the directory of offices, in the main page's design. */
export default function BranchesPage({
  initialConfig,
  initialOffices,
}: {
  initialConfig: HomePageConfig | null;
  initialOffices: OfficesPageConfig | null;
}) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="br">
      <Branches initial={initialOffices} />
    </StaticPage>
  );
}

function Branches({ initial }: { initial: OfficesPageConfig | null }) {
  const lang = useLang();
  const { config, loading, refetch } = useOfficesPageConfig(initial);
  const title = pickText(lang, "Офисы и банкоматы", "Ofislar va bankomatlar", "Offices and ATMs");
  const status = config ? "ready" : loading ? "loading" : "error";

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: pickText(lang, "Главная", "Bosh sahifa", "Home"), href: "/" }, { label: title }]}
        eyebrow={pickText(lang, "ЧАБ «Трастбанк»", "«Trastbank» XAB", "Trastbank")}
        title={title}
        lead={pickText(
          lang,
          "Офисы банковских услуг, филиалы и банкоматы на карте — адреса, режим работы и поиск по городу.",
          "Bank xizmatlari ofislari, filiallar va bankomatlar xaritada — manzillar, ish vaqti va shahar bo‘yicha qidiruv.",
          "Banking service offices, branches and ATMs on the map — addresses, opening hours and search by city."
        )}
        aside={
          config ? (
            <HeroFacts
              k={lang}
              items={[
                { value: String(config.offices?.length ?? 0), label: pickText(lang, "офисов", "ofis", "offices") },
                { value: String(config.atms?.length ?? 0), label: pickText(lang, "банкоматов", "bankomat", "ATMs") },
              ]}
            />
          ) : undefined
        }
        status={status}
        onRetry={() => void refetch()}
      />
      {config ? (
        <>
          <PageSection id="offices" eyebrow={pickText(lang, "Карта", "Xarita", "Map")} title={title}>
            <BranchesMapSection config={config} bare />
          </PageSection>
          <PageSection alt side="left" tight eyebrow={pickText(lang, "Справочник", "Ma’lumotnoma", "Directory")} title={pickText(lang, "Филиалы и офисы", "Filiallar va ofislar", "Branches and offices")}>
            <OfficesDirectory config={config} />
          </PageSection>
        </>
      ) : loading ? (
        <PageSection>
          <GridSkeleton count={3} />
        </PageSection>
      ) : null}
    </>
  );
}

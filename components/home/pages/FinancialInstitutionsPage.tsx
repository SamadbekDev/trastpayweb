"use client";

import Link from "next/link";
import { pickText, useLang } from "@/hooks/useLang";
import { tr, trDeep } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import { FINANCIAL_INSTITUTIONS_DATA as FINANCIAL_INSTITUTIONS_DATA_RU } from "@/data/extraSections";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage, { SectionMaterials } from "../page/StaticPage";
import { CardGrid, HeroFacts, Icon, PageHero, PageSection, Rows, TileCard, vars } from "../page/kit";

/** /finansovym-institutam — interbank and international cooperation. */
export default function FinancialInstitutionsPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="fi">
      <FinancialInstitutions />
    </StaticPage>
  );
}

function FinancialInstitutions() {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const data = trDeep(lang, FINANCIAL_INSTITUTIONS_DATA_RU, PAGES_DICT, UI_DICT);
  const swift = t("SWIFT код ЧАБ «Трастбанк»:").replace(/:\s*$/, "");

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Межбанковское и международное сотрудничество") }]}
        eyebrow={t("Финансовым институтам")}
        title={t("Межбанковское и международное сотрудничество")}
        lead={t(
          "ЧАБ «Трастбанк» развивает корреспондентские отношения с банками Узбекистана и зарубежными финансовыми институтами, проводит операции на межбанковском рынке и выпускает документарные аккредитивы."
        )}
        cta={
          <>
            <Link href="/kontakty" className="tb-btn tb-btn--sun">
              {t("Контакты и реквизиты")}
              <Icon name="arrow" className="tb-arrow" />
            </Link>
            <Link href="/investitsii" className="tb-btn tb-btn--ghost">
              {t("Инвестиционные программы →").replace(/\s*→\s*$/, "")}
            </Link>
          </>
        }
        aside={
          <HeroFacts
            k={lang}
            items={[
              { value: "TRSAUZ22", label: swift },
              {
                value: String(data.domesticBanks.length + data.foreignBanks.length),
                label: pickText(lang, "банков-корреспондентов", "muxbir bank", "correspondent banks"),
              },
            ]}
          />
        }
      />

      <PageSection eyebrow={t("Финансовым институтам")} title={t("Межбанковское и международное сотрудничество")}>
        <CardGrid k={lang}>
          {data.directions.map((d, i) => (
            <TileCard key={d.title} index={i} icon="globe" title={d.title} text={d.desc} />
          ))}
        </CardGrid>
      </PageSection>

      <PageSection alt side="left">
        <div className="tf-grid tf-grid--2">
          <div className="pg-panel" data-rv>
            <h2 className="pg-panel__title">{t("Банки-корреспонденты в Узбекистане")}</h2>
            <Rows rows={data.domesticBanks.map((b, i) => ({ key: b, label: String(i + 1).padStart(2, "0"), value: b }))} />
          </div>
          <div className="pg-panel" data-rv style={vars({ "--i": 1 })}>
            <h2 className="pg-panel__title">{t("Зарубежные банки-корреспонденты")}</h2>
            <Rows rows={data.foreignBanks.map((b) => ({ key: b.name, label: b.country, value: b.name }))} />
          </div>
        </div>
      </PageSection>

      <SectionMaterials sectionId="finansovym-institutam" alt={false} />
    </>
  );
}

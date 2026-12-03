"use client";

import Link from "next/link";
import { useLang } from "@/hooks/useLang";
import { tr, trDeep } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import { ITFC_INVESTMENT_DATA as ITFC_INVESTMENT_DATA_RU } from "@/data/extraSections";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage from "../page/StaticPage";
import { Checks, HeroFacts, Icon, PageHero, PageSection, vars } from "../page/kit";

/** /investitsii — investment offers and the ITFC credit line. */
export default function InvestmentsPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="iv">
      <Investments />
    </StaticPage>
  );
}

function Investments() {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const data = trDeep(lang, ITFC_INVESTMENT_DATA_RU, PAGES_DICT, UI_DICT);

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Инвестиционные предложения и линия ITFC") }]}
        eyebrow={t("Инвестиции и торговое финансирование")}
        title={t("Инвестиционные предложения и линия ITFC")}
        lead={t(
          "ЧАБ «Трастбанк» приглашает предпринимателей и инвесторов к реализации проектов с использованием международных кредитных линий и инструментов торгового финансирования."
        )}
        cta={
          <>
            <Link href="/zayavki?tab=business" className="tb-btn tb-btn--sun">
              {t("Подать заявку на финансирование")}
              <Icon name="arrow" className="tb-arrow" />
            </Link>
            <Link href="/finansovym-institutam" className="tb-btn tb-btn--ghost">
              {t("Финансовым институтам")}
            </Link>
          </>
        }
        aside={
          <HeroFacts
            k={lang}
            title={data.partner}
            items={[
              { value: data.amount, label: t("Сумма линии") },
              { value: data.date, label: t("Договор от") },
            ]}
          />
        }
      />

      <PageSection eyebrow={`${t("Договор от")} ${data.date}`} title={data.partner} lead={`${t("Механизм финансирования:")} ${data.mechanism}.`}>
        <div className="tf-grid tf-grid--2">
          <div className="pg-panel" data-rv>
            <h3 className="pg-panel__title">{t("Допустимые проекты")}</h3>
            <Checks items={data.eligible} />
          </div>
          <div className="pg-panel" data-rv style={vars({ "--i": 1 })}>
            <h3 className="pg-panel__title">{t("Исключённые отрасли")}</h3>
            <ul className="pg-checks pg-checks--no">
              {data.prohibited.map((item) => (
                <li key={item}>
                  <Icon name="info" size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageSection>
    </>
  );
}

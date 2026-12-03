"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { pickText, useLang } from "@/hooks/useLang";
import { tr, trDeep } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import { SCORING_FIELDS_RU } from "@/data/creditScoring";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage from "../page/StaticPage";
import { useTween } from "../shared/motion";
import { HeroFacts, Icon, PageHero, PageSection, vars } from "../page/kit";

/** /kredity/scoring — preliminary credit scoring in the calculator layout of «/». */
export default function CreditScoringPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="sc">
      <Scoring />
    </StaticPage>
  );
}

/** the scale shown next to the score (as on the old page; the thresholds 55 / 75 are on it) */
const MAX = 100;

function Scoring() {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const fields = trDeep(lang, SCORING_FIELDS_RU, PAGES_DICT, UI_DICT);
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(SCORING_FIELDS_RU.map((f) => [f.id, f.options[0].pts]))
  );
  const total = useMemo(() => Object.values(values).reduce((a, v) => a + v, 0), [values]);
  const shown = useTween(total);

  const verdict =
    total >= 75
      ? {
          title: "Высокий шанс одобрения",
          desc: "Вы соответствуете основным требованиям скоринга для получения микрозайма, автокредита или ипотеки.",
        }
      : total >= 55
        ? { title: "Средний шанс одобрения", desc: "Кредит может быть одобрен при наличии поручителя, страхового полиса или залога." }
        : {
            title: "Требуется дополнительное обеспечение",
            desc: "Рекомендуем обратиться в филиал банка с документами о дополнительном доходе или залоге.",
          };

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[
          { label: t("Главная"), href: "/" },
          { label: pickText(lang, "Кредиты", "Kreditlar", "Loans"), href: "/kredity" },
          { label: t("Скоринг кредитоспособности") },
        ]}
        eyebrow={t("Кредитование · Предварительная оценка")}
        title={t("Скоринг кредитоспособности")}
        lead={t("Узнайте предварительную оценку возможности получения кредита в ЧАБ «Трастбанк» перед подачей онлайн-заявки.")}
        aside={
          <HeroFacts
            k={lang}
            items={[
              { value: String(fields.length), label: pickText(lang, "вопросов анкеты", "so‘rovnoma savoli", "questions") },
              { value: `75+`, label: t("Высокий шанс одобрения") },
            ]}
          />
        }
      />

      <PageSection eyebrow={t("Кредитование · Предварительная оценка")} title={t("Предварительный балл")}>
        <div className="tb-calc" data-rv>
          <div className="tb-calc__form">
            <div className="pg-form">
              {fields.map((f) => (
                <label key={f.id} className="pg-label">
                  {f.label}
                  <select
                    className="tb-select"
                    value={values[f.id]}
                    onChange={(e) => setValues((prev) => ({ ...prev, [f.id]: Number(e.target.value) }))}
                  >
                    {f.options.map((o) => (
                      <option key={o.label} value={o.pts}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>
          <div className="tb-calc__result">
            <span className="tb-eyebrow is-light">{t("Предварительный балл")}</span>
            <div className="tb-calc__big">
              {Math.round(shown)} <small style={{ fontSize: "0.4em", opacity: 0.7 }}>/ {MAX}</small>
            </div>
            <div className="tb-range" style={vars({ "--p": `${Math.min(100, (total / MAX) * 100)}%`, height: 8, margin: "10px 0 22px", cursor: "default" })} aria-hidden />
            <div className="tb-calc__row">
              <span>
                <Icon name="check" size={18} />
              </span>
              <b>{t(verdict.title)}</b>
            </div>
            <p className="tb-calc__note" style={{ marginTop: 4 }}>
              {t(verdict.desc)}
            </p>
            <div className="tb-calc__cta" style={{ marginTop: "auto", paddingTop: 22 }}>
              <Link href="/zayavki?tab=credit" className="tb-btn tb-btn--sun">
                {t("Подать заявку на кредит")}
                <Icon name="arrow" className="tb-arrow" />
              </Link>
              <Link href="/kredity" className="tb-btn tb-btn--ghost" style={{ color: "#fff", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.4)" }}>
                {t("Все кредитные программы")}
              </Link>
            </div>
          </div>
        </div>
      </PageSection>
    </>
  );
}

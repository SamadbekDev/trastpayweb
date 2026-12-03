"use client";
/* eslint-disable @next/next/no-img-element -- CMS flags, same as the rates section of «/» */

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLang } from "@/hooks/useLang";
import { tr, trDeep } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import { CURRENCY_OPERATIONS as CURRENCY_OPERATIONS_RU } from "@/data/currencyPage";
import useHomePageConfig from "@/hooks/useHomePageConfig";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage, { SectionMaterials } from "../page/StaticPage";
import { fmtNum } from "../shared/text";
import { CardGrid, Checks, HeroFacts, Icon, PageHero, PageSection, Segmented, TileCard, vars } from "../page/kit";

/** /valyuta — exchange rates (CMS «Курсы валют», the same as on «/»), the converter and the currency operations. */
export default function CurrencyPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="fx">
      <Currency config={initialConfig} />
    </StaticPage>
  );
}

type Direction = "toUzs" | "fromUzs";

function Currency({ config: initial }: { config: HomePageConfig | null }) {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const { config } = useHomePageConfig(initial);
  const table = useMemo(
    () =>
      (config?.currency?.rates ?? [])
        .filter((r) => r.code !== "UZS")
        .map((r) => ({
          code: r.code,
          name: getLocalizedText(r.name, lang),
          flag: r.flag ? getMediaUrl(r.flag) : "",
          buy: Number(r.buy) || 0,
          sell: Number(r.sell) || 0,
          cbu: Number(r.cbu) || 0,
        })),
    [config, lang]
  );
  const updated = config?.currency?.updatedAt?.trim() || "";
  const operations = trDeep(lang, CURRENCY_OPERATIONS_RU, PAGES_DICT, UI_DICT);
  const [amount, setAmount] = useState("100");
  const [code, setCode] = useState("USD");
  const [direction, setDirection] = useState<Direction>("toUzs");

  const rate = table.find((r) => r.code === code) ?? table[0];
  const value = parseFloat(amount.replace(/\s+/g, "")) || 0;
  const converted = !rate ? 0 : direction === "toUzs" ? value * rate.buy : rate.sell > 0 ? value / rate.sell : 0;
  const since = updated ? ` · ${t("Данные на")} ${updated}` : "";
  const sum = t("сум");

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Курсы валют") }]}
        eyebrow={updated ? `${t("Курсы валют")} · ${t("Обновлено")} ${updated}` : t("Курсы валют")}
        title={t("Курсы валют и валютно-обменные операции")}
        lead={t(
          "Актуальные курсы покупки, продажи и курс ЦБ РУз. Обмен наличной валюты в офисах Трастбанка и мгновенная онлайн-конвертация в приложении Trastpay."
        )}
        cta={
          <>
            <Link href="/filialy" className="tb-btn tb-btn--sun">
              <Icon name="pin" size={18} />
              {t("Обменные пункты на карте")}
            </Link>
            <a href="#converter" className="tb-btn tb-btn--ghost">
              {t("Калькулятор обмена")}
            </a>
          </>
        }
        aside={
          <HeroFacts
            k={lang}
            title={t("Курсы валют")}
            items={table.slice(0, 4).map((r) => ({ value: fmtNum(r.cbu), label: `${r.code} · ${t("Курс ЦБ РУз")}` }))}
          />
        }
      />

      <PageSection
        eyebrow={updated ? `${t("Данные на")} ${updated}` : t("Курсы валют")}
        title={t("Курсы иностранных валют (UZS)")}
        lead={t("За 1 единицу валюты")}
      >
        <div className="tb-panel" data-rv>
          <div className="pg-table-wrap">
            <table className="tb-rates__table" style={{ minWidth: 620 }}>
              <thead>
                <tr>
                  <th>{t("Валюта")}</th>
                  <th>{t("Покупка банком")}</th>
                  <th>{t("Продажа банком")}</th>
                  <th>{t("Курс ЦБ РУз")}</th>
                </tr>
              </thead>
              <tbody>
                {table.map((r, i) => (
                  <tr key={r.code} style={vars({ "--i": i })}>
                    <td>
                      <span className="tb-cur">
                        {r.flag ? <img src={r.flag} alt="" /> : <span className="tb-badge tb-badge--brand">{r.code}</span>}
                        <span>
                          {r.code}
                          <small>{r.name}</small>
                        </span>
                      </span>
                    </td>
                    <td className="tb-num">{fmtNum(r.buy)}</td>
                    <td className="tb-num" style={{ color: "var(--brand-600)" }}>
                      {fmtNum(r.sell)}
                    </td>
                    <td className="tb-num" style={{ color: "var(--ink-600)" }}>
                      {fmtNum(r.cbu)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageSection>

      <PageSection id="converter" alt side="left" eyebrow={t("Калькулятор обмена")} title={t("Конвертер валют")}>
        <div className="tb-panel tb-conv" data-rv style={{ scrollMarginTop: 96 }}>
          <Segmented<Direction>
            items={[
              { id: "toUzs", label: `${code} → UZS · ${t("покупка")}` },
              { id: "fromUzs", label: `UZS → ${code} · ${t("продажа")}` },
            ]}
            active={direction}
            onChange={setDirection}
            label={t("Конвертер валют")}
          />
          <div className="pg-form" style={{ marginTop: 8 }}>
            <div>
              <label className="tb-field-label" htmlFor="fx-amount">
                {direction === "toUzs" ? `${t("Сумма")} (${code})` : `${t("Сумма")} (UZS)`}
              </label>
              <div className="tb-field">
                <input id="fx-amount" type="number" min="0" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
                <select value={code} onChange={(e) => setCode(e.target.value)} aria-label={t("Валюта")}>
                  {table.map((r) => (
                    <option key={r.code} value={r.code}>
                      {r.code}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <span className="tb-field-label">{t("Результат расчёта")}</span>
              <div className="tb-field">
                <output className="tb-num">
                  {fmtNum(converted)} {direction === "toUzs" ? sum : code}
                </output>
              </div>
            </div>
          </div>
          <p className="tb-conv__note">
            1 {code} = {fmtNum(!rate ? 0 : direction === "toUzs" ? rate.buy : rate.sell)} {sum}
            {since}
          </p>
        </div>
      </PageSection>

      <PageSection id="operations" eyebrow={t("Курсы валют")} title={t("Валютно-обменные операции")}>
        <CardGrid k={lang}>
          {operations.map((op, i) => (
            <TileCard key={op.id} index={i} icon="swap" title={op.title} text={op.description}>
              <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--line-200)" }}>
                <Checks items={op.details} />
              </div>
            </TileCard>
          ))}
        </CardGrid>
      </PageSection>

      <SectionMaterials sectionId="valyuta" />
    </>
  );
}

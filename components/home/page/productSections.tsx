"use client";
/* eslint-disable @next/next/no-img-element -- CMS media, same as the rest of the home design (unoptimized) */

import { useMemo, useState } from "react";
import BranchesMapSection from "@/components/branches/BranchesMapSection";
import { useDepositCalc } from "@/hooks/useDepositCalc";
import { useLang, pickText } from "@/hooks/useLang";
import type { CardProduct, CardVirtualOnlineConfig } from "@/types/cards";
import type { DepositDetailPageConfig, DepositFaqItem, DepositHighlight, DepositStep, OfficesMapConfig } from "@/types/deposits";
import type { I18nText } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import { useTween } from "../shared/motion";
import { SuggestRail } from "../shared/Rail";
import { statLabels } from "./catalogText";
import { CardGrid, Checks, Chips, DocList, Faq, Icon, PageSection, SmartLink, TileCard, vars } from "./kit";

/*
 * Sections of the product pages (deposits / cards) in the main page's design: facts, benefits, steps, the deposit
 * calculator (tb-calc of «/»), useful info tabs, documents, offices map, suggested products, FAQ.
 * Each section alternates white / alt through `alt` given by the page.
 */

type Txt = I18nText | string | null | undefined;
function useT() {
  const lang = useLang();
  return { lang, t: (v: Txt) => getLocalizedText(v, lang) };
}

const HIGHLIGHT_ICONS: Record<string, string> = {
  percent: "percent",
  rate: "percent",
  calendar: "calendar",
  term: "calendar",
  clock: "clock",
  wallet: "wallet",
  money: "wallet",
  amount: "wallet",
  card: "card",
  shield: "shield",
  globe: "globe",
  phone: "phone2",
  mobile: "phone2",
  bolt: "bolt",
};

/** Key figures of the product (rate, term, amount…). */
export function FactsSection({ title, items, alt }: { title?: Txt; items: DepositHighlight[]; alt?: boolean }) {
  const { lang, t } = useT();
  if (!items?.length) return null;
  return (
    <PageSection alt={alt} tight eyebrow={pickText(lang, "Условия", "Shartlar", "Terms")} title={t(title) || pickText(lang, "Главное о продукте", "Mahsulot haqida asosiysi", "Key facts")}>
      <CardGrid cols={items.length >= 4 ? 4 : 3}>
        {items.map((h, i) => (
          <TileCard key={h.id} index={i} icon={HIGHLIGHT_ICONS[h.icon] ?? "check"} title={t(h.value)} text={t(h.label)} />
        ))}
      </CardGrid>
    </PageSection>
  );
}

/** Benefit cards (pictures from the CMS when set). */
export function BenefitsSection({ items, alt }: { items: DepositDetailPageConfig["benefits"]; alt?: boolean }) {
  const { lang, t } = useT();
  if (!items?.length) return null;
  return (
    <PageSection alt={alt} side={alt ? "left" : "right"} eyebrow={pickText(lang, "Преимущества", "Afzalliklar", "Benefits")} title={pickText(lang, "Почему это удобно", "Nega bu qulay", "Why it is convenient")}>
      <CardGrid cols={items.length === 4 ? 4 : items.length === 2 ? 2 : 3}>
        {items.map((b, i) => (
          <TileCard
            key={b.id}
            index={i}
            icon="check"
            image={b.image ? getMediaUrl(b.image) : undefined}
            imageFit="contain"
            href={b.extra && b.extraHref ? b.extraHref : undefined}
            title={t(b.title)}
            text={t(b.description)}
            more={b.extra ? t(b.extra) : undefined}
          />
        ))}
      </CardGrid>
    </PageSection>
  );
}

/** Numbered steps («Как открыть»). */
export function StepsSection({
  title,
  subtitle,
  steps,
  cta,
  ctaHref,
  alt,
  id,
}: {
  title?: Txt;
  subtitle?: Txt;
  steps: DepositStep[];
  cta?: Txt;
  ctaHref?: string;
  alt?: boolean;
  id?: string;
}) {
  const { lang, t } = useT();
  if (!steps?.length) return null;
  return (
    <PageSection
      id={id}
      alt={alt}
      side={alt ? "left" : "right"}
      eyebrow={pickText(lang, "Пошагово", "Bosqichma-bosqich", "Step by step")}
      title={t(title) || pickText(lang, "Как оформить", "Qanday rasmiylashtirish", "How to apply")}
      lead={t(subtitle) || undefined}
      actions={
        t(cta) ? (
          <SmartLink href={ctaHref || "#calculator"} className="tb-btn tb-btn--brand">
            {t(cta)}
            <Icon name="arrow" className="tb-arrow" />
          </SmartLink>
        ) : undefined
      }
    >
      <CardGrid cols={steps.length === 4 ? 4 : steps.length === 2 ? 2 : 3}>
        {steps.map((s, i) => (
          <TileCard
            key={s.id}
            index={i}
            icon="arrowUR"
            href={t(s.linkText) && s.href ? s.href : undefined}
            title={t(s.title)}
            text={t(s.description)}
            more={t(s.linkText) || undefined}
          />
        ))}
      </CardGrid>
    </PageSection>
  );
}

/* ───────── deposit calculator (the tb-calc of «/») ───────── */

const fmt = (n: number) => Math.round(n).toLocaleString("ru-RU").replace(/,/g, " ").replace(/ /g, " ");

function monthsLabel(months: number, lang: string) {
  if (lang === "en") return `${months} ${months === 1 ? "month" : "months"}`;
  if (lang === "uz") return `${months} oy`;
  const n = Math.abs(months) % 100;
  const n1 = n % 10;
  if (n > 10 && n < 20) return `${months} месяцев`;
  if (n1 === 1) return `${months} месяц`;
  if (n1 > 1 && n1 < 5) return `${months} месяца`;
  return `${months} месяцев`;
}

const pct = (val: number, min: number, max: number) => `${(((val - min) / (max - min || 1)) * 100).toFixed(2)}%`;

export function DepositCalcSection({ config, alt }: { config: DepositDetailPageConfig; alt?: boolean }) {
  const { lang, t } = useT();
  const terms = useMemo(() => config.calculatorTerms ?? [], [config.calculatorTerms]);
  const termMin = Math.min(...terms.map((x) => x.months), 3);
  const termMax = Math.max(...terms.map((x) => x.months), 24);
  const [amount, setAmount] = useState(config.calculatorDefault);
  const [months, setMonths] = useState(terms.find((x) => x.months === 3)?.months || terms[0]?.months || termMin);
  const [topUp, setTopUp] = useState(true);
  const [partial, setPartial] = useState(false);

  const rate = useMemo(() => {
    const near = [...terms].sort((a, b) => Math.abs(a.months - months) - Math.abs(b.months - months))[0];
    return near?.rate || config.calculatorRate;
  }, [terms, months, config.calculatorRate]);

  // income from dashboard-api (day-accurate schedule); the local estimate is shown until it answers
  const api = useDepositCalc(
    config.calculatorMax && amount > 0
      ? { amount, termMonths: months, rate: Math.round(rate * 1e4) / 1e4, currency: config.calculatorCurrency, capitalization: false }
      : null
  );
  const result = useMemo(() => {
    let r = api ? api.totalAmount : amount * (1 + (rate / 100) * (months / 12));
    if (topUp) r *= 1.002;
    if (partial) r *= 0.997;
    return r;
  }, [api, amount, months, rate, topUp, partial]);
  const shown = useTween(result);

  if (!config.calculatorMax) return null;
  const cur = config.calculatorCurrency === "USD" ? "$" : pickText(lang, "сум", "so‘m", "sum");
  const L = {
    amount: pickText(lang, "Какую сумму хотите вложить?", "Qancha summa kiritmoqchisiz?", "How much do you want to invest?"),
    term: pickText(lang, "На какой срок?", "Qancha muddatga?", "For what term?"),
    params: pickText(lang, "Параметры вклада", "Omonat parametrlari", "Deposit parameters"),
    topUp: pickText(lang, "Пополнение вклада", "Omonatni to‘ldirish", "Deposit top-up"),
    partial: pickText(lang, "Частичное снятие", "Qisman yechib olish", "Partial withdrawal"),
    result: pickText(lang, "Сумма в конце срока", "Muddat oxiridagi summa", "Amount at maturity"),
    rate: pickText(lang, "Ставка", "Stavka", "Rate"),
    perYear: pickText(lang, "годовых", "yillik", "per year"),
    termRow: pickText(lang, "Срок", "Muddat", "Term"),
    income: pickText(lang, "Доход", "Daromad", "Income"),
    note: pickText(lang, "Предварительный расчёт. Не является офертой.", "Dastlabki hisob. Oferta hisoblanmaydi.", "Preliminary calculation. Not an offer."),
  };
  const sw = [
    { id: "topUp", label: L.topUp, on: topUp, set: setTopUp },
    { id: "partial", label: L.partial, on: partial, set: setPartial },
  ];

  return (
    <PageSection
      id="calculator"
      alt={alt}
      side={alt ? "left" : "right"}
      eyebrow={pickText(lang, "Калькулятор", "Kalkulyator", "Calculator")}
      title={t(config.calculatorTitle) || pickText(lang, "Рассчитайте доход", "Daromadni hisoblang", "Estimate your income")}
    >
      <div className="tb-calc" data-rv>
        <div className="tb-calc__form">
          <div>
            <div className="tb-calc__label">
              <span>{L.amount}</span>
              <output className="tb-num">
                {fmt(amount)} {cur}
              </output>
            </div>
            <input
              type="range"
              className="tb-range"
              min={config.calculatorMin}
              max={config.calculatorMax}
              step={config.calculatorCurrency === "USD" ? 100 : 100_000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              aria-label={L.amount}
              style={vars({ "--p": pct(amount, config.calculatorMin, config.calculatorMax) })}
            />
            <div className="tb-calc__scale">
              <span>
                {fmt(config.calculatorMin)} {cur}
              </span>
              <span>
                {fmt(config.calculatorMax)} {cur}
              </span>
            </div>
          </div>
          <div>
            <div className="tb-calc__label">
              <span>{L.term}</span>
              <output className="tb-num">{monthsLabel(months, lang)}</output>
            </div>
            <input
              type="range"
              className="tb-range"
              min={termMin}
              max={termMax}
              step={1}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              aria-label={L.term}
              style={vars({ "--p": pct(months, termMin, termMax) })}
            />
            <div className="tb-calc__scale">
              <span>{monthsLabel(termMin, lang)}</span>
              <span>{monthsLabel(termMax, lang)}</span>
            </div>
          </div>
          <div>
            <div className="tb-calc__label" style={{ marginBottom: 12 }}>
              {L.params}
            </div>
            <div className="tb-switches">
              {sw.map((s) => (
                <button key={s.id} type="button" role="switch" aria-checked={s.on} className="tb-switch" onClick={() => s.set(!s.on)}>
                  <span>{s.label}</span>
                  <i />
                </button>
              ))}
            </div>
          </div>
          {t(config.calculatorRateCaption) ? (
            <span className="tb-badge tb-badge--brand" style={{ alignSelf: "flex-start", height: "auto", padding: "9px 14px", whiteSpace: "normal", lineHeight: 1.35 }}>
              {t(config.calculatorRateCaption)}
            </span>
          ) : null}
        </div>

        <div className="tb-calc__result">
          <span style={{ opacity: 0.85 }}>{L.result}</span>
          <div className="tb-calc__big" aria-live="polite">
            {fmt(shown)}
          </div>
          <span style={{ opacity: 0.85, marginBottom: 28 }}>{cur}</span>
          <div style={{ marginTop: "auto" }}>
            <div className="tb-calc__row">
              <span>{L.rate}</span>
              <b>
                {String(rate).replace(".", ",")}% {L.perYear}
              </b>
            </div>
            <div className="tb-calc__row">
              <span>{L.termRow}</span>
              <b>{monthsLabel(months, lang)}</b>
            </div>
            <div className="tb-calc__row">
              <span>{L.income}</span>
              <b>
                {fmt(result - amount)} {cur}
              </b>
            </div>
            <div className="tb-calc__cta">
              <SmartLink className="tb-btn tb-btn--sun" href={config.heroPrimaryHref || "/zayavki"}>
                {t(config.heroPrimaryCta) || pickText(lang, "Открыть вклад", "Omonat ochish", "Open deposit")}
                <Icon name="arrow" className="tb-arrow" />
              </SmartLink>
              <SmartLink className="tb-btn tb-btn--glass" href="#info">
                {pickText(lang, "Подробнее", "Batafsil", "Details")}
              </SmartLink>
            </div>
            <p className="tb-calc__note">{L.note}</p>
          </div>
        </div>
      </div>

      <SuggestRail
        title={pickText(lang, "Вам также подойдёт", "Sizga ham mos keladi", "Also suitable for you")}
        items={(config.suggested ?? []).map((s) => ({
          id: s.id,
          href: s.href,
          title: t(s.title),
          badge: s.badge ? t(s.badge) : undefined,
          stats: [
            { value: t(s.rate), label: pickText(lang, "Ставка", "Stavka", "Rate") },
            { value: t(s.amount), label: pickText(lang, "Сумма", "Summa", "Amount") },
            { value: t(s.term), label: pickText(lang, "Срок", "Muddat", "Term") },
          ],
        }))}
      />
    </PageSection>
  );
}

/** «Полезная информация» tabs (CMS info tabs). */
export function InfoSection({ config, alt }: { config: DepositDetailPageConfig; alt?: boolean }) {
  const { lang, t } = useT();
  const tabs = config.infoTabs ?? [];
  const [active, setActive] = useState(tabs[0]?.id ?? "");

  const content = useMemo(() => {
    const fromCms = config.infoTabContent?.find((x) => x.id === active);
    if (fromCms?.items?.length) return { title: t(fromCms.title), items: fromCms.items.map(t) };
    const first = config.infoTabContent?.[0];
    return first ? { title: t(first.title), items: first.items.map(t) } : null;
  }, [active, config, t]);

  const title = t(config.infoTitle) || pickText(lang, "Полезная информация", "Foydali ma’lumot", "Useful information");
  if (!tabs.length && !content) return null;
  const image = config.infoImage?.trim() ? getMediaUrl(config.infoImage) : "";

  return (
    <PageSection
      id="info"
      alt={alt}
      side={alt ? "left" : "right"}
      eyebrow={pickText(lang, "Условия", "Shartlar", "Terms")}
      title={title}
      actions={tabs.length > 1 ? <Chips light items={tabs.map((x) => ({ id: x.id, label: t(x.label) }))} active={active} onChange={setActive} label={title} /> : undefined}
    >
      <div className={image ? "tf-grid tf-grid--2" : undefined} style={{ alignItems: "stretch" }}>
        <div key={active} className="pg-panel" data-rv>
          {content?.title ? <h3 className="pg-panel__title">{content.title}</h3> : null}
          {content?.items ? <Checks items={content.items.filter(Boolean)} /> : null}
        </div>
        {image ? (
          <div className="pg-panel" data-rv style={{ ...vars({ "--i": 1 }), padding: 0, overflow: "hidden", minHeight: 280 }}>
            <img src={image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        ) : null}
      </div>
    </PageSection>
  );
}

export function DocumentsSection({ config, alt }: { config: DepositDetailPageConfig; alt?: boolean }) {
  const { lang, t } = useT();
  const docs = config.documents ?? [];
  if (!docs.length) return null;
  return (
    <PageSection alt={alt} side={alt ? "left" : "right"} tight eyebrow="PDF" title={t(config.documentsTitle) || pickText(lang, "Документы", "Hujjatlar", "Documents")}>
      <DocList
        items={docs.map((d) => ({ title: t(d.title), meta: t(d.date) || undefined, href: d.href }))}
      />
    </PageSection>
  );
}

export function OfficesSection({ config, alt }: { config: OfficesMapConfig; alt?: boolean }) {
  const { lang } = useT();
  if (!config.offices?.length && !config.atms?.length) return null;
  return (
    <PageSection id="offices" alt={alt} side={alt ? "left" : "right"} eyebrow={pickText(lang, "Офисы", "Ofislar", "Offices")} title={pickText(lang, "Офисы и банкоматы", "Ofislar va bankomatlar", "Offices and ATMs")}>
      <BranchesMapSection config={config} bare />
    </PageSection>
  );
}

export function FaqSection({ title, items, alt }: { title?: Txt; items: DepositFaqItem[]; alt?: boolean }) {
  const { lang, t } = useT();
  const [all, setAll] = useState(false);
  if (!items?.length) return null;
  const shown = all ? items : items.slice(0, 7);
  return (
    <PageSection id="faq" alt={alt} side={alt ? "left" : "right"} eyebrow="FAQ" title={t(title) || pickText(lang, "Частые вопросы", "Ko‘p beriladigan savollar", "FAQ")}>
      <Faq items={shown.map((f) => ({ q: t(f.question), a: t(f.answer) }))} />
      {!all && items.length > shown.length ? (
        <div style={{ marginTop: 24 }}>
          <button type="button" className="tb-btn tb-btn--ghost" onClick={() => setAll(true)}>
            {pickText(lang, "Показать все вопросы", "Barcha savollar", "Show all questions")}
          </button>
        </div>
      ) : null}
    </PageSection>
  );
}

/** Other cards («Вам также подойдёт»). */
export function SuggestedCardsSection({ products, alt }: { products: CardProduct[]; alt?: boolean }) {
  const { lang, t } = useT();
  if (!products?.length) return null;
  const labels = statLabels(lang, "card");
  return (
    <PageSection alt={alt} side={alt ? "left" : "right"} tight>
      <SuggestRail
        title={pickText(lang, "Вам также подойдёт", "Sizga ham mos keladi", "Also suitable for you")}
        items={products.map((p) => ({
          id: p.id,
          href: `/karty/${p.id}`,
          title: t(p.title),
          text: t(p.description) || undefined,
          stats: [
            { value: t(p.rate), label: labels.rate },
            { value: t(p.amount), label: labels.amount },
            { value: t(p.term), label: labels.term },
          ],
        }))}
      />
    </PageSection>
  );
}

/** «Виртуальная карта онлайн»: text, picture, steps and the CTA. */
export function VirtualOnlineSection({ config, alt }: { config?: CardVirtualOnlineConfig; alt?: boolean }) {
  const { lang, t } = useT();
  if (!config || (!t(config.title) && !config.steps?.length)) return null;
  const image = getMediaUrl(config.image, "");
  return (
    <PageSection
      alt={alt}
      side={alt ? "left" : "right"}
      eyebrow={pickText(lang, "Онлайн", "Onlayn", "Online")}
      title={t(config.title)}
      lead={t(config.subtitle) || undefined}
      actions={
        t(config.ctaText) ? (
          <SmartLink href={config.ctaHref || "#"} className="tb-btn tb-btn--brand">
            {t(config.ctaText)}
            <Icon name="arrow" className="tb-arrow" />
          </SmartLink>
        ) : undefined
      }
    >
      <div className={image ? "tf-grid tf-grid--2" : undefined} style={{ alignItems: "stretch" }}>
        {image ? (
          <div className="pg-panel" data-rv style={{ padding: 0, overflow: "hidden", minHeight: 280, display: "grid", placeItems: "center" }}>
            <img src={image} alt="" style={{ maxWidth: "100%", maxHeight: 360, objectFit: "contain" }} />
          </div>
        ) : null}
        <div data-rv style={vars({ "--i": 1 })}>
          {t(config.stepsTitle) ? <h3 className="pg-panel__title">{t(config.stepsTitle)}</h3> : null}
          <ol className="pg-steps">
            {config.steps.map((s) => (
              <li key={s.id}>
                <b>{t(s.title)}</b>
                {t(s.description) ? <p>{t(s.description)}</p> : null}
                {t(s.linkText) && s.href ? (
                  <SmartLink href={s.href} className="tf-card__more" style={{ display: "inline-block", marginTop: 12 }}>
                    {t(s.linkText)}
                  </SmartLink>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </PageSection>
  );
}

"use client";
/* eslint-disable @next/next/no-img-element -- CMS media, same as the rest of the home design (unoptimized) */

import { Fragment, useMemo, useState, type ReactNode } from "react";
import { CardGrid, Checks, Chips, DocList, Faq, Icon, PageSection, Segmented, SmartLink, TileCard, vars } from "@/components/home/page/kit";
import { useTween } from "@/components/home/shared/motion";
import { pickText, useLang } from "@/hooks/useLang";
import type { CreditCalculatorContent, CreditPageContent, CreditProduct, CreditTextItem } from "@/types/credits";
import type { I18nText } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import { SharedAppDownload } from "@/components/home/AppDownload";
import OffersBlock from "@/components/home/OffersBlock";
import { cardIcon } from "@/components/home/page/benefitIcon";
import { RailArrows, RailTrack, SuggestRail, useRail } from "@/components/home/shared/Rail";
import { brandHref } from "./autoBrands";
import CreditHero from "./CreditHero";
import { buildCreditStats } from "./CreditProductStats";
import { creditProductImage } from "./productImages";

/*
 * A credit page (/kredity/[id] and the brand pages) in the main page's design — one layout for all templates
 * (standard / mortgage / auto / micro): kit hero, key figures, benefits, conditions, requirements, steps, how to
 * apply, the calculator (tb-calc of «/»), useful info, rate tables, documents, dealers, related, FAQ, app banner.
 * Sections come only when the CMS has their content; white / alt surfaces alternate automatically.
 */

type Txt = I18nText | string | null | undefined;

const fmt = (n: number) => Math.round(n).toLocaleString("ru-RU").replace(/[ ,]/g, " ");
const pct = (val: number, min: number, max: number) => `${(((val - min) / (max - min || 1)) * 100).toFixed(2)}%`;

function annuity(principal: number, annualRate: number, months: number) {
  if (principal <= 0 || months <= 0) return 0;
  const r = annualRate / 12;
  if (r === 0) return principal / months;
  const pow = Math.pow(1 + r, months);
  return (principal * r * pow) / (pow - 1);
}

function Range({
  label,
  value,
  shown,
  min,
  max,
  step,
  onChange,
  minLabel,
  maxLabel,
}: {
  label: string;
  value: number;
  shown: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  minLabel: string;
  maxLabel: string;
}) {
  return (
    <div>
      <div className="tb-calc__label">
        <span>{label}</span>
        <output className="tb-num">{shown}</output>
      </div>
      <input
        type="range"
        className="tb-range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        style={vars({ "--p": pct(value, min, max) })}
      />
      <div className="tb-calc__scale">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}

/** Credit calculator: price + down payment (auto / mortgage) or amount (standard / micro); annuity payment. */
function CreditCalc({ calc, template, alt, suggest }: { calc: CreditCalculatorContent; template: string; alt?: boolean; suggest?: ReactNode }) {
  const lang = useLang();
  const t = (v: Txt) => getLocalizedText(v, lang);
  const priceMode = calc.kind === "auto" || calc.kind === "mortgage" || template === "auto" || template === "mortgage";
  const tabs = (priceMode ? (calc.kind === "auto" ? calc.brands : calc.regions) : calc.tabs) ?? [];
  const options = priceMode ? [] : (calc.toggles ?? []);

  const [tabId, setTabId] = useState(tabs[0]?.id ?? "");
  const [optId, setOptId] = useState(options.find((o) => o.defaultOn)?.id ?? options[0]?.id ?? "");
  const [price, setPrice] = useState(calc.priceDefault || calc.priceMin || 0);
  const [down, setDown] = useState(calc.downDefault || calc.downMin || 0);
  const [amount, setAmount] = useState(calc.amountDefault || calc.amountMin || 50_000_000);
  const [months, setMonths] = useState(calc.termDefault || calc.termMin || 12);

  const tab = tabs.find((x) => x.id === tabId);
  const opt = options.find((x) => x.id === optId);
  const rate = useMemo(() => {
    let r = (priceMode ? tab?.rate : opt?.rate) ?? calc.rate ?? 0;
    if (!priceMode && tabId === "salary") r = Math.max(0.01, r - 0.04);
    return r;
  }, [priceMode, tab, opt, calc.rate, tabId]);

  const res = useMemo(() => {
    if (!priceMode) return { loan: amount, downAmount: 0, monthly: annuity(amount, rate, months), capped: false };
    const downAmount = Math.round((price * down) / 100);
    const requested = Math.max(price - downAmount, 0);
    const loan = tab?.maxLoan ? Math.min(requested, tab.maxLoan) : requested;
    return { loan, downAmount, monthly: annuity(loan, rate, months), capped: Boolean(tab?.maxLoan && requested > tab.maxLoan) };
  }, [priceMode, amount, price, down, months, rate, tab]);
  const shown = useTween(res.monthly);

  const cur = t(calc.currencySuffix) || pickText(lang, "сум", "so‘m", "sum");
  const mo = t(calc.monthsSuffix) || pickText(lang, "мес.", "oy", "mo");
  const termMin = calc.termMin || 12;
  const termMax = calc.termMax || 60;
  const rateText = (priceMode ? t(tab?.rateLabel) : t(opt?.rateLabel)) || t(calc.rateLabel) || `${(rate * 100).toFixed(1).replace(".", ",")}%`;
  const title = pickText(lang, "Рассчитайте платёж", "To‘lovni hisoblang", "Estimate your payment");

  return (
    <PageSection
      id="calculator"
      alt={alt}
      side={alt ? "left" : "right"}
      eyebrow={pickText(lang, "Калькулятор", "Kalkulyator", "Calculator")}
      title={title}
      actions={
        tabs.length > 1 ? (
          tabs.length <= 4 ? (
            <Segmented light items={tabs.map((x) => ({ id: x.id, label: t(x.label) }))} active={tabId} onChange={setTabId} label={title} />
          ) : (
            <Chips light items={tabs.map((x) => ({ id: x.id, label: t(x.label) }))} active={tabId} onChange={setTabId} label={title} />
          )
        ) : undefined
      }
    >
      <div className="tb-calc" data-rv>
        <div className="tb-calc__form">
          {priceMode ? (
            <>
              <Range
                label={t(calc.priceLabel) || pickText(lang, "Стоимость", "Narxi", "Price")}
                value={price}
                shown={`${fmt(price)} ${cur}`}
                min={calc.priceMin}
                max={calc.priceMax}
                step={calc.priceStep || 500_000}
                onChange={setPrice}
                minLabel={`${fmt(calc.priceMin)} ${cur}`}
                maxLabel={`${fmt(calc.priceMax)} ${cur}`}
              />
              <Range
                label={t(calc.downLabel) || pickText(lang, "Первоначальный взнос", "Boshlang‘ich badal", "Down payment")}
                value={down}
                shown={`${down}% · ${fmt(res.downAmount)} ${cur}`}
                min={calc.downMin}
                max={calc.downMax}
                step={1}
                onChange={setDown}
                minLabel={`${calc.downMin}%`}
                maxLabel={`${calc.downMax}%`}
              />
            </>
          ) : (
            <Range
              label={t(calc.amountLabel) || pickText(lang, "Сумма кредита", "Kredit summasi", "Loan amount")}
              value={amount}
              shown={`${fmt(amount)} ${cur}`}
              min={calc.amountMin || 1_000_000}
              max={calc.amountMax || 100_000_000}
              step={1_000_000}
              onChange={setAmount}
              minLabel={`${fmt(calc.amountMin || 1_000_000)} ${cur}`}
              maxLabel={`${fmt(calc.amountMax || 100_000_000)} ${cur}`}
            />
          )}
          <Range
            label={t(calc.termQuestion) || pickText(lang, "Срок", "Muddat", "Term")}
            value={months}
            shown={`${months} ${mo}`}
            min={termMin}
            max={termMax}
            step={1}
            onChange={setMonths}
            minLabel={`${termMin} ${mo}`}
            maxLabel={`${termMax} ${mo}`}
          />
          {options.length > 1 ? (
            <div>
              <div className="tb-calc__label" style={{ marginBottom: 12 }}>
                {pickText(lang, "Обеспечение", "Ta’minot", "Collateral")}
              </div>
              <Chips light items={options.map((o) => ({ id: o.id, label: t(o.label) }))} active={optId} onChange={setOptId} label="options" />
            </div>
          ) : null}
          {t(calc.resultNote) ? (
            <span className="tb-badge tb-badge--brand" style={{ alignSelf: "flex-start", height: "auto", padding: "9px 14px", whiteSpace: "normal", lineHeight: 1.35 }}>
              {t(calc.resultNote)}
            </span>
          ) : null}
        </div>

        <div className="tb-calc__result">
          <span style={{ opacity: 0.85 }}>{t(calc.resultLabel) || pickText(lang, "Ежемесячный платёж", "Oylik to‘lov", "Monthly payment")}</span>
          <div className="tb-calc__big" aria-live="polite">
            {fmt(shown)}
          </div>
          <span style={{ opacity: 0.85, marginBottom: 28 }}>{cur}</span>
          <div style={{ marginTop: "auto" }}>
            <div className="tb-calc__row">
              <span>{t(calc.loanLabel) || pickText(lang, "Сумма кредита", "Kredit summasi", "Loan amount")}</span>
              <b>
                {fmt(res.loan)} {cur}
              </b>
            </div>
            {priceMode ? (
              <div className="tb-calc__row">
                <span>{t(calc.downAmountLabel) || pickText(lang, "Взнос", "Badal", "Down payment")}</span>
                <b>
                  {fmt(res.downAmount)} {cur}
                </b>
              </div>
            ) : null}
            <div className="tb-calc__row">
              <span>{t(calc.rateCaption) || pickText(lang, "Ставка", "Stavka", "Rate")}</span>
              <b>{rateText}</b>
            </div>
            <div className="tb-calc__row">
              <span>{t(calc.termCaption) || pickText(lang, "Срок", "Muddat", "Term")}</span>
              <b>
                {months} {mo}
              </b>
            </div>
            <div className="tb-calc__cta">
              <SmartLink className="tb-btn tb-btn--sun" href="#zayavka">
                {t(calc.submitLabel) || t(calc.primaryCta) || pickText(lang, "Подать заявку", "Ariza berish", "Apply")}
                <Icon name="arrow" className="tb-arrow" />
              </SmartLink>
            </div>
            <p className="tb-calc__note">
              {t(calc.disclaimer)}
              {res.capped && tab?.maxLoan ? ` ${t(calc.limitNote)} ${fmt(tab.maxLoan)} ${cur}.` : ""}
            </p>
          </div>
        </div>
      </div>
      {suggest}
    </PageSection>
  );
}

/** Cards as a slider that glides on its own and moves by hand (swipe, drag, arrows): related loans, partner dealers. */
function RailSection({ alt, eyebrow, title, children }: { alt: boolean; eyebrow: string; title: string; children: ReactNode[] }) {
  const lang = useLang();
  const rail = useRail();
  return (
    <PageSection
      alt={alt}
      side={alt ? "left" : "right"}
      eyebrow={eyebrow}
      title={title}
      actions={
        children.length > 1 ? (
          <RailArrows prev={rail.prev} next={rail.next} labels={[pickText(lang, "Назад", "Orqaga", "Previous"), pickText(lang, "Вперёд", "Oldinga", "Next")]} />
        ) : undefined
      }
    >
      <RailTrack rail={rail} label={title}>
        {children}
      </RailTrack>
    </PageSection>
  );
}

function hasCalc(calc?: CreditCalculatorContent) {
  return Boolean(calc && ((calc.priceMax && calc.priceMax > 0) || (calc.amountMax && calc.amountMax > 0) || calc.termMax));
}

export default function CreditPage({
  page,
  product,
  image,
}: {
  page: CreditPageContent;
  product?: CreditProduct;
  image?: string;
}) {
  const lang = useLang();
  const t = (v: Txt) => getLocalizedText(v, lang);
  const [infoTab, setInfoTab] = useState(page.infoTabs?.[0]?.id ?? "");
  const [allFaq, setAllFaq] = useState(false);

  const title = t(product?.title) || t(page.heroTitle) || t(page.breadcrumb);
  const heroImage = image || page.heroImage || (product ? creditProductImage(product) : "") || "";
  const stats = buildCreditStats({ product, page, text: t });

  /* the sections in reading order; `alt` alternates over the rendered ones */
  const blocks: { key: string; render: (alt: boolean) => ReactNode }[] = [];
  const add = (key: string, when: unknown, render: (alt: boolean) => ReactNode) => {
    if (when) blocks.push({ key, render });
  };

  /** `icon`: one name for every tile, or a name per tile (e.g. matching its wording) */
  const tiles = (items: CreditTextItem[], icon: string | ((x: CreditTextItem) => string), hrefOf?: (x: CreditTextItem) => string | undefined) =>
    items.map((x, i) => {
      const href = hrefOf?.(x) ?? x.href;
      return (
        <TileCard
          key={x.id}
          index={i}
          icon={typeof icon === "function" ? icon(x) : icon}
          image={x.image ? getMediaUrl(x.image) : undefined}
          imageFit="contain"
          href={href && href !== "#" ? href : undefined}
          title={t(x.title)}
          text={t(x.text)}
          more={t(x.link) || undefined}
        />
      );
    });
  const cols = (n: number) => (n === 4 ? 4 : n === 2 ? 2 : 3) as 2 | 3 | 4;

  add("stats", stats.length, (alt) => (
    <PageSection alt={alt} tight eyebrow={pickText(lang, "Условия", "Shartlar", "Terms")} title={t(product?.statsTitle) || pickText(lang, "Главное о кредите", "Kredit haqida asosiysi", "Key facts")}>
      <CardGrid cols={cols(stats.length)}>
        {stats.map((s, i) => (
          <TileCard key={s.id} index={i} icon={["wallet", "calendar", "percent", "card"][i % 4]} title={s.value} text={s.label} />
        ))}
      </CardGrid>
    </PageSection>
  ));

  /* the untitled «highlights» strip and «Выгодные условия» (conditions) only repeat the key figures above — not rendered */

  add("benefits", page.benefits?.length, (alt) => (
    <PageSection alt={alt} side={alt ? "left" : "right"} eyebrow={pickText(lang, "Преимущества", "Afzalliklar", "Benefits")} title={t(page.whyTitle) || pickText(lang, "Почему удобно", "Nega qulay", "Why it is convenient")}>
      <CardGrid cols={cols(page.benefits.length)}>{tiles(page.benefits, (x) => cardIcon(x.icon, t(x.title), t(x.text), "shield"))}</CardGrid>
    </PageSection>
  ));

  add("requirements", page.requirements?.length, (alt) => (
    <PageSection alt={alt} side={alt ? "left" : "right"} eyebrow={pickText(lang, "Требования", "Talablar", "Requirements")} title={pickText(lang, "Требования и документы", "Talablar va hujjatlar", "Requirements and documents")}>
      <div className={page.requirements.length > 1 ? "tf-grid tf-grid--2" : undefined} style={{ alignItems: "stretch" }}>
        {page.requirements.map((r, i) => (
          <div key={r.id} className="pg-panel" data-rv style={vars({ "--i": i })}>
            <h3 className="pg-panel__title">{t(r.title)}</h3>
            <Checks items={r.items.map(t).filter(Boolean)} />
          </div>
        ))}
      </div>
      {t(page.calloutTitle) || t(page.calloutText) ? (
        <p className="pg-note" style={{ marginTop: 18 }}>
          {t(page.calloutTitle) ? <b>{t(page.calloutTitle)} </b> : null}
          {t(page.calloutText)}
        </p>
      ) : null}
    </PageSection>
  ));

  add("steps", page.steps?.length, (alt) => (
    <PageSection
      alt={alt}
      side={alt ? "left" : "right"}
      eyebrow={pickText(lang, "Пошагово", "Bosqichma-bosqich", "Step by step")}
      title={t(page.stepsBannerTitle) || pickText(lang, "Как получить кредит", "Kreditni qanday olish", "How to get a loan")}
      lead={t(page.stepsBannerSubtitle) || undefined}
      actions={
        t(page.stepsCta) ? (
          <SmartLink href={page.stepsCtaHref || "#zayavka"} className="tb-btn tb-btn--brand">
            {t(page.stepsCta)}
            <Icon name="arrow" className="tb-arrow" />
          </SmartLink>
        ) : undefined
      }
    >
      <CardGrid cols={cols(page.steps.length)}>{tiles(page.steps, "arrowUR")}</CardGrid>
    </PageSection>
  ));

  add("channels", page.channels?.length, (alt) => (
    <PageSection
      id="zayavka"
      alt={alt}
      side={alt ? "left" : "right"}
      eyebrow={pickText(lang, "Заявка", "Ariza", "Application")}
      title={t(page.howToTitle) || pickText(lang, "Как оформить", "Qanday rasmiylashtirish", "How to apply")}
      lead={t(page.howToSubtitle) || undefined}
    >
      <div className={page.channels.length > 1 ? "tf-grid tf-grid--2" : undefined} style={{ alignItems: "stretch" }}>
        {page.channels.map((c, i) => (
          <div key={c.id} className="pg-panel" data-rv style={vars({ "--i": i })}>
            {t(c.badge) ? <span className="tb-badge tb-badge--brand">{t(c.badge)}</span> : null}
            <h3 className="pg-panel__title" style={{ marginTop: 12 }}>
              {t(c.title)}
            </h3>
            <ol className="pg-steps" style={{ gridTemplateColumns: "1fr" }}>
              {c.steps.map((s) => (
                <li key={s.id}>
                  <b>{t(s.title)}</b>
                  {t(s.text) ? <p>{t(s.text)}</p> : null}
                  {t(s.link) && s.href ? (
                    <SmartLink href={s.href} className="tf-card__more" style={{ display: "inline-block", marginTop: 10 }}>
                      {t(s.link)}
                    </SmartLink>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </PageSection>
  ));

  // «Вам также подойдёт»: the main page's blue suggestion cards gliding under the calculator
  const relatedTitle = t(page.relatedTitle) || pickText(lang, "Вам также подойдёт", "Sizga ham mos keladi", "Also suitable for you");
  const statLabel = [
    pickText(lang, "Ставка", "Stavka", "Rate"),
    pickText(lang, "Сумма", "Summa", "Amount"),
    pickText(lang, "Срок", "Muddat", "Term"),
  ];
  const suggest = (page.related?.length ?? 0) > 0 && (
    <SuggestRail
      title={relatedTitle}
      items={page.related.map((x) => {
        const parts = t(x.text).split(" · ");
        return {
          id: x.id,
          href: x.href || "#",
          title: t(x.title),
          ...(parts.length === 3 ? { stats: parts.map((value, i) => ({ value, label: statLabel[i] })) } : { text: t(x.text) || undefined }),
        };
      })}
    />
  );
  const calcShown = hasCalc(page.calculator);
  add("calc", calcShown, (alt) => <CreditCalc calc={page.calculator} template={page.template} alt={alt} suggest={suggest} />);

  const activeInfo = page.infoTabs?.find((x) => x.id === infoTab) ?? page.infoTabs?.[0];
  const info = t(page.infoTitle) || pickText(lang, "Полезная информация", "Foydali ma’lumot", "Useful information");
  add("info", page.infoTabs?.length, (alt) => (
    <PageSection
      id="info"
      alt={alt}
      side={alt ? "left" : "right"}
      eyebrow={pickText(lang, "Информация", "Ma’lumot", "Information")}
      title={info}
      actions={
        page.infoTabs.length > 1 ? (
          <Chips light items={page.infoTabs.map((x) => ({ id: x.id, label: t(x.label) }))} active={activeInfo?.id ?? ""} onChange={setInfoTab} label={info} />
        ) : undefined
      }
    >
      <div className={page.infoImage ? "tf-grid tf-grid--2" : undefined} style={{ alignItems: "stretch" }}>
        <div key={activeInfo?.id} className="pg-panel" data-rv>
          {t(activeInfo?.title) ? <h3 className="pg-panel__title">{t(activeInfo?.title)}</h3> : null}
          <Checks items={(activeInfo?.items ?? []).map(t).filter(Boolean)} />
        </div>
        {page.infoImage ? (
          <div className="pg-panel" data-rv style={{ ...vars({ "--i": 1 }), padding: 0, overflow: "hidden", minHeight: 280 }}>
            <img src={getMediaUrl(page.infoImage)} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        ) : null}
      </div>
    </PageSection>
  ));

  add("rates", page.rateTables?.length || page.ratePanel, (alt) => (
    <PageSection alt={alt} side={alt ? "left" : "right"} eyebrow={pickText(lang, "Ставки", "Stavkalar", "Rates")} title={pickText(lang, "Процентные ставки", "Foiz stavkalari", "Interest rates")}>
      <div className="pg-stack">
        {page.ratePanel ? (
          <div className="pg-panel" data-rv>
            {t(page.ratePanel.badge) ? <span className="tb-badge tb-badge--brand">{t(page.ratePanel.badge)}</span> : null}
            <h3 className="pg-panel__title" style={{ marginTop: 12 }}>
              {t(page.ratePanel.value)}
            </h3>
            <dl className="pg-rows">
              {page.ratePanel.rows.map((r) => (
                <div key={r.id}>
                  <dt>{t(r.title)}</dt>
                  <dd>{t(r.text)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
        {(page.rateTables ?? []).map((tb) => (
          <div key={tb.id} className="pg-panel pg-prose" data-rv>
            <h3 className="pg-panel__title">{t(tb.title)}</h3>
            {t(tb.subtitle) ? <p>{t(tb.subtitle)}</p> : null}
            <div className="pg-table-wrap">
              <table>
                <thead>
                  <tr>
                    {tb.columns.map((c, i) => (
                      <th key={i}>{t(c)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tb.rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci}>{t(cell)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {t(tb.footnote) ? <p className="pg-note">{t(tb.footnote)}</p> : null}
          </div>
        ))}
      </div>
    </PageSection>
  ));

  add("docs", page.documents?.length, (alt) => (
    <PageSection alt={alt} side={alt ? "left" : "right"} tight eyebrow="PDF" title={pickText(lang, "Документы", "Hujjatlar", "Documents")}>
      <DocList items={page.documents.map((d) => ({ title: t(d.title), meta: t(d.date) || undefined, href: d.href }))} />
    </PageSection>
  ));

  add("dealers", page.dealers?.length, (alt) => (
    <RailSection
      alt={alt}
      eyebrow={pickText(lang, "Партнёры", "Hamkorlar", "Partners")}
      title={t(page.dealersTitle) || pickText(lang, "Автосалоны-партнёры", "Hamkor avtosalonlar", "Partner dealers")}
    >
      {tiles(page.dealers, "home", (x) => x.href || brandHref(`${x.title.ru} ${x.title.uz} ${x.title.en}`, x.id))}
    </RailSection>
  ));

  // no calculator on the page — the suggestions get a section of their own
  add("related", !calcShown && page.related?.length, (alt) => (
    <PageSection alt={alt} side={alt ? "left" : "right"} tight>
      {suggest}
    </PageSection>
  ));

  // «Предложения для вас»: the main page's slider, from CMS «Предложения» (same on every page; hidden when empty)
  add("offers", true, () => <OffersBlock />);

  const faq = page.faq ?? [];
  add("faq", faq.length, (alt) => (
    <PageSection id="faq" alt={alt} side={alt ? "left" : "right"} eyebrow="FAQ" title={t(page.faqTitle) || pickText(lang, "Частые вопросы", "Ko‘p beriladigan savollar", "FAQ")}>
      <Faq items={(allFaq ? faq : faq.slice(0, 7)).map((f) => ({ q: t(f.question), a: t(f.answer) }))} />
      {!allFaq && faq.length > 7 ? (
        <div style={{ marginTop: 24 }}>
          <button type="button" className="tb-btn tb-btn--ghost" onClick={() => setAllFaq(true)}>
            {t(page.faqMore) || pickText(lang, "Показать все вопросы", "Barcha savollar", "Show all questions")}
          </button>
        </div>
      ) : null}
    </PageSection>
  ));

  // the main page's «download the app» block, content from the shared CMS app banner (same on every page)
  add("app", true, (alt) => (
    <SharedAppDownload alt={alt} fallback={{ title: t(page.appTitle), text: t(page.appText) || undefined, cta: t(page.appPrimary) || undefined }} />
  ));

  return (
    <>
      <CreditHero
        catalogLabel={t(page.catalogCrumb)}
        title={title}
        subtitle={t(page.heroSubtitle) || t(product?.description)}
        primary={t(page.heroPrimary)}
        primaryHref={page.heroPrimaryHref || (hasCalc(page.calculator) ? "#calculator" : "#zayavka")}
        secondary={t(page.heroSecondary)}
        secondaryHref={page.heroSecondaryHref || "#calculator"}
        image={heroImage}
      />
      {blocks.map((b, i) => (
        <Fragment key={b.key}>{b.render(i % 2 === 1)}</Fragment>
      ))}
    </>
  );
}

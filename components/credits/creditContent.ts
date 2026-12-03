import {
  CREDIT_DEFAULTS,
  CREDIT_TEMPLATE_DEFAULTS,
  CREDIT_UI,
  type CalcDefaults,
  type CreditDefaults,
  type Pair,
} from "@/data/creditDefaults";
import { CREDITS_DICT } from "@/i18n/dict/credits";
import { tr } from "@/i18n/tr";
import type {
  CreditCalculatorContent,
  CreditDetailConfig,
  CreditInfoTab,
  CreditPageContent,
  CreditProduct,
  CreditRequirement,
  CreditsPageConfig,
  CreditTextItem,
} from "@/types/credits";
import type { I18nText, Language } from "@/types/pageConfig";
import { creditProductImage } from "./productImages";

/*
 * Credit content = CMS + defaults (data/creditDefaults.ts) + translations (i18n/dict/credits.ts).
 * The CMS keeps one page per template, so the product-specific blocks (key features, conditions, requirements,
 * useful info, calculator figures, related loans) come from the defaults; a product's own CMS `details` still win.
 * Every { ru, uz, en } text whose uz / en is empty is filled from the dictionary by its Russian source.
 * Pure functions — used on the server (brand pages) and on the client.
 */

const LANGS: Exclude<Language, "ru">[] = ["uz", "en"];
const fromDict = (lang: Exclude<Language, "ru">, ru: string) => {
  const hit = tr(lang, ru, CREDITS_DICT);
  return hit === ru ? "" : hit;
};

/** A Russian source string as { ru, uz, en } (uz / en from the dictionary, empty when missing → falls back to ru). */
export const L = (ru: string): I18nText => ({ ru, uz: fromDict("uz", ru), en: fromDict("en", ru) });

const isText = (v: unknown): v is I18nText => Boolean(v && typeof v === "object" && typeof (v as I18nText).ru === "string");

/** Fills empty uz / en of every { ru, uz, en } inside the value from the dictionary (a copy; the input is kept). */
export function fillCreditI18n<T>(value: T): T {
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (isText(v)) {
      if (!v.ru.trim()) return v;
      const out = { ...v };
      for (const lang of LANGS) if (!out[lang]?.trim()) out[lang] = fromDict(lang, v.ru);
      return out;
    }
    if (v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype) {
      return Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, x]) => [k, walk(x)]));
    }
    return v;
  };
  return walk(value) as T;
}

/** The catalog with the translations filled in. */
export function withCatalogDefaults(config: CreditsPageConfig | null): CreditsPageConfig | null {
  return config ? fillCreditI18n(config) : config;
}

const items = (prefix: string, pairs: Pair[]): CreditTextItem[] =>
  pairs.map(([title, text], i) => ({ id: `${prefix}-${i + 1}`, title: L(title), text: L(text) }));

const join = (parts: (I18nText | undefined)[]): I18nText => {
  const shown = parts.filter((p): p is I18nText => Boolean(p?.ru));
  return {
    ru: shown.map((p) => p.ru).join(" · "),
    uz: shown.map((p) => p.uz || p.ru).join(" · "),
    en: shown.map((p) => p.en || p.ru).join(" · "),
  };
};

/** Up to eight other loans (a slider under the calculator): the same group first, then the rest of the catalog. */
function relatedLoans(product: CreditProduct, catalog: CreditsPageConfig | null): CreditTextItem[] {
  if (!catalog) return [];
  const others = catalog.products.filter((p) => p.id !== product.id);
  const ordered = [...others.filter((p) => p.groupId === product.groupId), ...others.filter((p) => p.groupId !== product.groupId)];
  return ordered.slice(0, 8).map((p) => ({
    id: `rel-${p.id}`,
    title: p.title,
    text: join([p.rate, p.amount, p.term]),
    link: L(CREDIT_UI.more),
    href: `/kredity/${p.id}`,
    image: creditProductImage(p),
  }));
}

const clamp = (v: number | undefined, min: number, max: number) => (v == null ? v : Math.min(Math.max(v, min), max));

function withCalc(calc: CreditCalculatorContent | undefined, d: CalcDefaults | undefined): CreditCalculatorContent | undefined {
  if (!calc || !d) return calc;
  const next: CreditCalculatorContent = { ...calc };
  const set = <K extends keyof CreditCalculatorContent>(key: K, v: CreditCalculatorContent[K] | undefined) => {
    if (v !== undefined) next[key] = v;
  };
  set("rate", d.rate);
  if (d.rateLabel) next.rateLabel = L(d.rateLabel);
  set("priceMax", d.priceMax);
  set("priceDefault", d.priceDefault);
  set("downMin", d.downMin);
  set("downDefault", d.downDefault);
  set("amountMax", d.amountMax);
  set("amountDefault", d.amountDefault);
  set("termMin", d.termMin);
  set("termMax", d.termMax);
  set("termDefault", d.termDefault);

  const priceMode = next.kind === "auto" || next.kind === "mortgage";
  if (d.single) {
    const tab = { id: "product", label: L(d.single.label), rate: d.single.rate, rateLabel: L(d.single.rateLabel), maxLoan: d.single.maxLoan };
    if (next.kind === "auto") next.brands = [tab];
    else next.regions = [tab];
  }
  if (!priceMode && !d.keepOptions) {
    next.tabs = [];
    next.toggles = (d.toggles ?? []).map((o) => ({ id: o.id, label: L(o.label), rate: o.rate, rateLabel: L(o.rateLabel) }));
  }

  // keep the defaults inside the (new) ranges
  if (next.priceMax) next.priceDefault = clamp(next.priceDefault, next.priceMin || 0, next.priceMax) ?? next.priceDefault;
  if (next.amountMax) next.amountDefault = clamp(next.amountDefault, next.amountMin || 0, next.amountMax) ?? next.amountDefault;
  if (next.termMax) next.termDefault = clamp(next.termDefault, next.termMin || 1, next.termMax) ?? next.termDefault;
  if (next.downMax) next.downDefault = clamp(next.downDefault, next.downMin || 0, next.downMax) ?? next.downDefault;
  return next;
}

function requirementsOf(page: CreditPageContent, d: CreditDefaults | undefined, template: string): CreditRequirement[] {
  const td = CREDIT_TEMPLATE_DEFAULTS[template];
  if (td?.requirements && !d?.borrower && !d?.property) {
    return td.requirements.map((r, i) => ({ id: `req-${i + 1}`, title: L(r.title), items: r.items.map(L) }));
  }
  const borrower = d?.borrower ?? td?.borrower;
  if (!borrower && !d?.property) return page.requirements ?? [];
  const out: CreditRequirement[] = [];
  if (borrower) out.push({ id: "borrower", title: L(td?.borrowerTitle || CREDIT_UI.borrower), items: borrower.map(L) });
  else out.push(...(page.requirements ?? []).slice(0, 1));
  if (d?.property) out.push({ id: "property", title: L(CREDIT_UI.property), items: d.property.map(L) });
  return out;
}

function infoTabsOf(page: CreditPageContent, d: CreditDefaults, template: string): CreditInfoTab[] {
  const docs = d.documents ?? CREDIT_TEMPLATE_DEFAULTS[template]?.documents;
  const tabs: CreditInfoTab[] = [{ id: "terms", label: L(CREDIT_UI.terms), title: L(CREDIT_UI.termsTitle), items: d.terms.map(L) }];
  if (docs?.length) tabs.push({ id: "documents", label: L(CREDIT_UI.documents), title: L(CREDIT_UI.documents), items: docs.map(L) });
  return tabs.length ? tabs : page.infoTabs;
}

/** The CMS template page made specific to its product (see the header comment). */
export function withCreditDefaults(detail: CreditDetailConfig, catalog: CreditsPageConfig | null = null): CreditDetailConfig {
  const product = fillCreditI18n(detail.product);
  const cms = detail.page;
  const template = (product.template === "micro" || product.groupId === "micro" ? "micro" : cms.template || product.template) as string;
  const d = CREDIT_DEFAULTS[product.id];
  const td = CREDIT_TEMPLATE_DEFAULTS[template];

  const page: CreditPageContent = { ...cms };
  if (td?.steps) page.steps = items("step", td.steps);
  if (td?.stepsBannerTitle) page.stepsBannerTitle = L(td.stepsBannerTitle);
  if (td?.stepsBannerSubtitle) page.stepsBannerSubtitle = L(td.stepsBannerSubtitle);
  if (td?.howToTitle) page.howToTitle = L(td.howToTitle);
  if (td?.faq) page.faq = td.faq.map(([q, a], i) => ({ id: `faq-${i + 1}`, question: L(q), answer: L(a) }));
  const benefits = d?.benefits ?? td?.benefits;
  if (benefits) {
    page.benefits = items("benefit", benefits);
    const why = d?.whyTitle ?? td?.whyTitle;
    if (why) page.whyTitle = L(why);
  }

  if (d) {
    page.heroSubtitle = L(d.lead);
    page.highlights = items("feature", d.highlights);
    if (d.conditions) {
      page.conditions = items("condition", d.conditions);
      if (d.conditionsTitle) page.conditionsTitle = L(d.conditionsTitle);
    }
    page.infoTabs = infoTabsOf(cms, d, template);
    if (d.rateTables) page.rateTables = (cms.rateTables ?? []).filter((tb) => d.rateTables!.includes(tb.title?.ru ?? ""));
    page.calculator = withCalc(cms.calculator, d.calc) ?? cms.calculator;
  } else {
    page.heroSubtitle = product.description;
  }
  page.requirements = requirementsOf(cms, d, template);
  page.heroTitle = product.title;
  // the CMS hero picture is shared by the whole template — the product's own picture comes first
  page.heroImage = product.image?.trim() || cms.heroImage || creditProductImage(product);

  const related = relatedLoans(product, catalog);
  if (related.length) {
    page.related = related;
    page.relatedTitle = L(CREDIT_UI.related);
  }

  // the product's own CMS overrides stay on top
  const merged = product.details ? { ...page, ...product.details } : page;
  return { product, page: fillCreditI18n(merged) };
}

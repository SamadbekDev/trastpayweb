"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CalculatorConfig, Language } from "@/types/pageConfig";
import type { CreditProduct } from "@/types/credits";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getCreditsPage, getDepositsPage } from "@/api/pageService";

/**
 * State and maths of the home-page calculator — the same rules as components/LoanCalculator
 * (deposit / credit / auto / mortgage tabs, toggles, annuity payment, «Вам также подойдёт»),
 * so the experimental home pages show identical numbers in their own skin.
 */
type Mode = "deposit" | "credit" | "auto" | "mortgage" | null;

export type Suggested = {
  id: string;
  title: string;
  rate: string;
  amount: string;
  term: string;
  badge: string;
  href: string;
};

const pick = (lang: Language, ru: string, uz: string, en: string) => (lang === "uz" ? uz : lang === "en" ? en : ru);

function modeOf(tabId: string): Mode {
  if (tabId === "loan" || tabId === "deposits" || tabId === "deposit") return "deposit";
  if (tabId === "auto") return "auto";
  if (tabId === "mortgage" || tabId === "ipoteka") return "mortgage";
  if (["credit", "credits", "loan-credit", "consumer"].includes(tabId)) return "credit";
  return null;
}

function matchesCreditTab(p: CreditProduct, mode: Mode) {
  if (mode === "auto") return p.template === "auto" || p.groupId === "auto";
  if (mode === "mortgage") return p.template === "mortgage" || p.groupId === "mortgage";
  if (mode === "credit")
    return p.template !== "auto" && p.template !== "mortgage" && p.groupId !== "auto" && p.groupId !== "mortgage";
  return false;
}

export function termText(months: number, lang: Language) {
  if (months >= 12 && months % 12 === 0) {
    const y = months / 12;
    if (lang === "en") return `${y} ${y === 1 ? "year" : "years"}`;
    if (lang === "uz") return `${y} yil`;
    return `${y} ${y === 1 ? "год" : y < 5 ? "года" : "лет"}`;
  }
  return pick(lang, `${months} мес.`, `${months} oy`, `${months} mo.`);
}

export function useCalcModel(config: CalculatorConfig | undefined, lang: Language) {
  const tabs = useMemo(() => config?.tabs || [], [config?.tabs]);
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || "");
  const mode = modeOf(activeTab);
  const deposit = mode === "deposit";

  const [amount, setAmount] = useState(config?.amountDefault || 5_000_000);
  const [months, setMonths] = useState(config?.termDefaultMonths || 60);
  const [toggles, setToggles] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    config?.toggles?.forEach((x) => (init[x.id] = !!x.defaultOn));
    return init;
  });
  const [selectId, setSelectId] = useState(
    () => config?.toggles?.find((x) => x.defaultOn)?.id || config?.toggles?.[0]?.id || ""
  );
  const [topUp, setTopUp] = useState(true);
  const [partial, setPartial] = useState(false);

  // «Вам также подойдёт» — fetched once the calculator gets close to the viewport
  const sectionRef = useRef<HTMLElement | null>(null);
  const [near, setNear] = useState(false);
  const [suggestedRaw, setSuggestedRaw] = useState<Suggested[]>([]);

  useEffect(() => {
    if (near) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    if (!mode || !near) {
      if (!mode) setSuggestedRaw([]);
      return;
    }
    let cancelled = false;
    const badge = (i: number) =>
      i === 0
        ? pick(lang, "Рекомендуем", "Tavsiya etamiz", "Recommended")
        : i === 1
          ? pick(lang, "Новый продукт", "Yangi mahsulot", "New product")
          : "";
    const L = (x: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(x, lang);

    if (mode === "deposit") {
      void getDepositsPage()
        .then((page) => {
          if (cancelled) return;
          setSuggestedRaw(
            (page.products || []).map((p, i) => ({
              id: p.id,
              title: L(p.title),
              rate: L(p.rate),
              amount: L(p.amount),
              term: L(p.term),
              badge: badge(i),
              href: p.primaryHref && p.primaryHref !== "#" ? p.primaryHref : `/vklady/${p.id}`,
            }))
          );
        })
        .catch(() => !cancelled && setSuggestedRaw([]));
    } else {
      void getCreditsPage()
        .then((page) => {
          if (cancelled) return;
          const all = page.products || [];
          const filtered = all.filter((p) => matchesCreditTab(p, mode));
          setSuggestedRaw(
            (filtered.length ? filtered : all).map((p, i) => ({
              id: p.id,
              title: L(p.title),
              rate: L(p.rate),
              amount: L(p.amount),
              term: L(p.term),
              badge: badge(i),
              href: `/kredity/${p.id}`,
            }))
          );
        })
        .catch(() => !cancelled && setSuggestedRaw([]));
    }
    return () => {
      cancelled = true;
    };
  }, [mode, near, lang]);

  // defaults per tab
  useEffect(() => {
    if (!config) return;
    if (deposit) {
      setAmount(100_000_000);
      setMonths(3);
    } else if (mode === "auto") {
      setAmount(150_000_000);
      setMonths(36);
    } else if (mode === "mortgage") {
      setAmount(300_000_000);
      setMonths(120);
    } else {
      setAmount(config.amountDefault || 5_000_000);
      setMonths(config.termDefaultMonths || 60);
    }
  }, [activeTab, mode, deposit, config]);

  const rate = useMemo(() => {
    let v = config?.baseRate ?? 0.22;
    if (deposit) {
      v = 0.188;
      if (topUp) v += 0.002;
      if (partial) v -= 0.003;
      return v;
    }
    if (mode === "auto") v = 0.24;
    if (mode === "mortgage") v = 0.18;
    if (config?.togglesAsSelect) {
      const sel = config.toggles?.find((x) => x.id === selectId);
      if (sel?.rate != null) v = sel.rate;
      else if (selectId === "insurance") v += 0.01;
    } else {
      if (toggles.salary) v -= 0.02;
      if (toggles.pensioner) v -= 0.01;
    }
    return v;
  }, [config, deposit, mode, partial, selectId, toggles, topUp]);

  const result = useMemo(() => {
    if (deposit) {
      let r = amount * (1 + rate * (months / 12));
      if (topUp) r *= 1.002;
      if (partial) r *= 0.997;
      return r;
    }
    const r = rate / 12;
    if (r === 0) return amount / months;
    return (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  }, [amount, deposit, months, partial, rate, topUp]);

  const L = (x: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(x, lang);

  const range = {
    amountMin: deposit ? 1_000_000 : mode === "mortgage" ? 50_000_000 : mode === "auto" ? 10_000_000 : config?.amountMin || 1_000_000,
    amountMax: deposit ? 5_000_000_000 : mode === "mortgage" ? 5_000_000_000 : mode === "auto" ? 1_000_000_000 : config?.amountMax || 50_000_000,
    termMin: deposit ? 3 : mode === "mortgage" || mode === "auto" ? 12 : config?.termMinMonths || 6,
    termMax: deposit ? 24 : mode === "mortgage" ? 240 : mode === "auto" ? 60 : config?.termMaxMonths || 60,
  };

  const labels = {
    result: deposit ? pick(lang, "Сумма в конце срока", "Muddat oxiridagi summa", "Amount at maturity") : L(config?.resultLabel),
    amount: deposit
      ? pick(lang, "Какую сумму хотите вложить?", "Qancha summa kiritmoqchisiz?", "How much do you want to invest?")
      : L(config?.amountLabel),
    term: deposit
      ? pick(lang, "На какой срок хотите открыть вклад?", "Qancha muddatga ochmoqchisiz?", "For what term do you want to open a deposit?")
      : L(config?.termLabel),
    primary: deposit ? pick(lang, "Открыть вклад", "Omonat ochish", "Open deposit") : L(config?.primaryCta),
    secondary: L(config?.secondaryCta),
    disclaimer: L(config?.disclaimer),
    note: L(config?.resultNote),
    amountStat: deposit
      ? pick(lang, "Сумма вклада", "Omonat summasi", "Deposit amount")
      : pick(lang, "Сумма кредита", "Kredit summasi", "Loan amount"),
    togglesTitle: deposit
      ? pick(lang, "Параметры вклада", "Omonat parametrlari", "Deposit parameters")
      : L(config?.togglesLabel) || pick(lang, "Снизить ставку", "Stavkani pasaytirish", "Lower the rate"),
    topUp: pick(lang, "Пополнение вклада", "Omonatni to‘ldirish", "Deposit top-up"),
    partial: pick(lang, "Частичное снятие", "Qisman yechib olish", "Partial withdrawal"),
    ratePill: deposit
      ? pick(
          lang,
          `${(rate * 100).toFixed(1).replace(".", ",")}% годовых — при максимальном сроке и капитализации`,
          `${(rate * 100).toFixed(1).replace(".", ",")}% yillik — maksimal muddat va kapitallashtirishda`,
          `${(rate * 100).toFixed(1)}% per year — at max term and capitalization`
        )
      : pick(
          lang,
          `${(rate * 100).toFixed(1).replace(".", ",")}% годовых — по выбранным условиям`,
          `${(rate * 100).toFixed(1).replace(".", ",")}% yillik — tanlangan shartlar bo‘yicha`,
          `${(rate * 100).toFixed(1)}% per year — for selected terms`
        ),
  };

  // income (deposit) or overpayment (credit) — used for the share rings
  const total = deposit ? result : result * months;
  const extra = Math.max(0, total - amount);

  const switches = deposit
    ? [
        { id: "topUp", label: labels.topUp, on: topUp, set: setTopUp },
        { id: "partial", label: labels.partial, on: partial, set: setPartial },
      ]
    : config?.togglesAsSelect
      ? []
      : (config?.toggles || []).map((x) => ({
          id: x.id,
          label: L(x.label),
          on: !!toggles[x.id],
          set: (v: boolean) => setToggles((p) => ({ ...p, [x.id]: v })),
        }));

  const select = config?.togglesAsSelect
    ? {
        value: selectId,
        set: setSelectId,
        options: (config.toggles || []).map((x) => ({ id: x.id, label: L(x.label) })),
      }
    : null;

  return {
    sectionRef,
    tabs: tabs.map((x) => ({ id: x.id, label: L(x.label) })),
    activeTab,
    setActiveTab,
    mode,
    deposit,
    amount,
    setAmount,
    months,
    setMonths,
    rate,
    result,
    total,
    extra,
    range,
    labels,
    switches,
    select,
    catalogHref: mode === "deposit" ? "/vklady" : mode ? "/kredity" : "#",
    suggested: suggestedRaw,
  };
}

export type CalcModel = ReturnType<typeof useCalcModel>;

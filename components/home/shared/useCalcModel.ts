"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CalcModeId, CalculatorConfig, CalculatorMode, Language } from "@/types/pageConfig";
import type { CreditProduct } from "@/types/credits";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getCreditsPage, getDepositsPage } from "@/api/pageService";
import { useDepositCalc } from "@/hooks/useDepositCalc";

/**
 * State and maths of the home-page calculator. Rates, ranges and discounts of the four tabs
 * (deposit / credit / auto / mortgage) come from the CMS («Калькулятор»); captions are static.
 */
type Mode = CalcModeId | null;

const MODE_ORDER: CalcModeId[] = ["deposit", "credit", "auto", "mortgage"];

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

function tabLabel(id: CalcModeId, lang: Language) {
  if (id === "deposit") return pick(lang, "Вклады", "Omonatlar", "Deposits");
  if (id === "credit") return pick(lang, "Кредиты", "Kreditlar", "Loans");
  if (id === "auto") return pick(lang, "Автокредит", "Avtokredit", "Car loan");
  return pick(lang, "Ипотека", "Ipoteka", "Mortgage");
}

export function useCalcModel(config: CalculatorConfig | undefined, lang: Language) {
  const modes = useMemo(
    () => MODE_ORDER.filter((id) => config?.[id] && config[id]?.enabled !== false),
    [config]
  );
  const [activeTab, setActiveTab] = useState<string>(modes[0] || "");
  const mode: Mode = (modes as string[]).includes(activeTab) ? (activeTab as CalcModeId) : (modes[0] ?? null);
  const deposit = mode === "deposit";
  const cfg: CalculatorMode | undefined = mode ? config?.[mode] : undefined;

  const [amount, setAmount] = useState(cfg?.amountDefault || 5_000_000);
  const [months, setMonths] = useState(cfg?.termDefaultMonths || 12);
  const [salary, setSalary] = useState(false);
  const [pensioner, setPensioner] = useState(false);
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
              href: `/vklady/${p.id}`,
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
    if (!cfg) return;
    setAmount(cfg.amountDefault);
    setMonths(cfg.termDefaultMonths);
  }, [cfg]);

  /** annual rate as a fraction: base ± the options of the tab */
  const rate = useMemo(() => {
    if (!cfg) return 0;
    let v = cfg.baseRate;
    if (deposit) {
      if (topUp) v += cfg.topUpBonus ?? 0;
      if (partial) v -= cfg.partialPenalty ?? 0;
    } else {
      if (salary) v -= cfg.salaryDiscount ?? 0;
      if (pensioner) v -= cfg.pensionerDiscount ?? 0;
    }
    return Math.max(0, v) / 100;
  }, [cfg, deposit, partial, pensioner, salary, topUp]);

  // deposit income from dashboard-api; the local simple-interest estimate is shown until it answers
  const api = useDepositCalc(
    deposit && amount > 0 ? { amount, termMonths: months, rate: Math.round(rate * 1e6) / 1e4, capitalization: false } : null
  );

  /** deposit: amount at maturity; loans: monthly annuity payment */
  const result = useMemo(() => {
    if (deposit) return api ? api.totalAmount : amount * (1 + rate * (months / 12));
    if (months <= 0) return 0;
    const r = rate / 12;
    if (r === 0) return amount / months;
    return (amount * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  }, [amount, api, deposit, months, rate]);

  const L = (x: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(x, lang);

  const range = {
    amountMin: cfg?.amountMin ?? 1_000_000,
    amountMax: cfg?.amountMax ?? 50_000_000,
    termMin: cfg?.termMinMonths ?? 3,
    termMax: cfg?.termMaxMonths ?? 60,
  };

  const labels = {
    result: deposit
      ? pick(lang, "Сумма в конце срока", "Muddat oxiridagi summa", "Amount at maturity")
      : pick(lang, "Ежемесячный платёж", "Oylik to‘lov", "Monthly payment"),
    amount: deposit
      ? pick(lang, "Какую сумму хотите вложить?", "Qancha summa kiritmoqchisiz?", "How much do you want to invest?")
      : pick(lang, "Какую сумму хотите получить?", "Qancha summa olmoqchisiz?", "How much do you need?"),
    term: deposit
      ? pick(lang, "На какой срок хотите открыть вклад?", "Qancha muddatga ochmoqchisiz?", "For what term do you want to open a deposit?")
      : pick(lang, "На какой срок?", "Qancha muddatga?", "For what term?"),
    primary: deposit
      ? pick(lang, "Открыть вклад", "Omonat ochish", "Open deposit")
      : pick(lang, "Оформить кредит", "Kredit rasmiylashtirish", "Apply for a loan"),
    disclaimer: L(config?.disclaimer),
    amountStat: deposit
      ? pick(lang, "Сумма вклада", "Omonat summasi", "Deposit amount")
      : pick(lang, "Сумма кредита", "Kredit summasi", "Loan amount"),
    togglesTitle: deposit
      ? pick(lang, "Параметры вклада", "Omonat parametrlari", "Deposit parameters")
      : pick(lang, "Снизить ставку", "Stavkani pasaytirish", "Lower the rate"),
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

  const switches = deposit
    ? [
        { id: "topUp", label: labels.topUp, on: topUp, set: setTopUp, shown: !!cfg?.topUpBonus },
        { id: "partial", label: labels.partial, on: partial, set: setPartial, shown: !!cfg?.partialPenalty },
      ]
    : [
        {
          id: "salary",
          label: pick(lang, "Получаю зарплату в Трастбанке", "Ish haqini Trastbankda olaman", "I get my salary at Trastbank"),
          on: salary,
          set: setSalary,
          shown: !!cfg?.salaryDiscount,
        },
        {
          id: "pensioner",
          label: pick(lang, "Неработающий пенсионер", "Ishlamaydigan pensioner", "Non-working pensioner"),
          on: pensioner,
          set: setPensioner,
          shown: !!cfg?.pensionerDiscount,
        },
      ];

  return {
    sectionRef,
    tabs: modes.map((id) => ({ id, label: tabLabel(id, lang) })),
    activeTab: mode ?? "",
    setActiveTab,
    amount,
    setAmount,
    months,
    setMonths,
    rate,
    result,
    range,
    labels,
    switches: switches.filter((x) => x.shown),
    catalogHref: mode === "deposit" ? "/vklady" : mode ? "/kredity" : "#",
    suggested: suggestedRaw,
  };
}

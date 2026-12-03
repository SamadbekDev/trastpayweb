import type { Language } from "@/types/pageConfig";

/**
 * Static captions of the product catalogs (/vklady, /karty, /kredity) and product pages. The CMS keeps only the
 * content (titles, rates, amounts, terms); these labels are the same for every product.
 */
const pick = (lang: Language, ru: string, uz: string, en: string) => (lang === "uz" ? uz : lang === "en" ? en : ru);

export function statLabels(lang: Language, kind: "deposit" | "card" | "credit") {
  if (kind === "card")
    return {
      rate: pick(lang, "Кешбэк / ставка", "Keshbek / stavka", "Cashback / rate"),
      amount: pick(lang, "Выпуск", "Chiqarish", "Issue"),
      term: pick(lang, "Срок действия", "Amal qilish muddati", "Validity"),
    };
  return {
    rate: pick(lang, "Ставка", "Stavka", "Rate"),
    amount: pick(lang, "Сумма", "Summa", "Amount"),
    term: pick(lang, "Срок", "Muddat", "Term"),
  };
}

export const moreLabel = (lang: Language) => pick(lang, "Подробнее", "Batafsil", "Details");
export const applyLabel = (lang: Language) => pick(lang, "Оформить", "Rasmiylashtirish", "Apply");
export const faqMoreLabel = (lang: Language) => pick(lang, "Показать ещё", "Yana ko‘rsatish", "Show more");

/** Category filter tabs of a catalog: «Все» + the categories that have products, in a fixed order. */
export function categoryTabs<C extends string>(
  lang: Language,
  present: readonly C[],
  labels: Record<C, [string, string, string]>
): { id: string; label: string }[] {
  const order = Object.keys(labels) as C[];
  const used = order.filter((c) => present.includes(c));
  if (used.length < 2) return [];
  return [
    { id: "all", label: pick(lang, "Все", "Barchasi", "All") },
    ...used.map((c) => {
      const [ru, uz, en] = labels[c];
      return { id: c, label: pick(lang, ru, uz, en) };
    }),
  ];
}

export const DEPOSIT_CATEGORY_LABELS = {
  sum: ["В сумах", "So‘mda", "In UZS"],
  fx: ["В валюте", "Valyutada", "Foreign currency"],
  online: ["Онлайн", "Onlayn", "Online"],
} satisfies Record<string, [string, string, string]>;

export const CARD_CATEGORY_LABELS = {
  sum: ["Суммовые", "So‘mli", "UZS cards"],
  fx: ["Валютные", "Valyuta", "Currency cards"],
  credit: ["Кредитные", "Kredit", "Credit cards"],
} satisfies Record<string, [string, string, string]>;

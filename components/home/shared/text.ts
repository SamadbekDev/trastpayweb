import type { CSSProperties } from "react";
import type { Language } from "@/types/pageConfig";

/** Static captions of the home design; the content itself comes from the CMS. */
const T = {
  since: {
    ru: "ЧАБ «Трастбанк» · с 1994 года",
    uz: "«Trastbank» XAB · 1994-yildan beri",
    en: "Trastbank · since 1994",
  },
  pressCenter: { ru: "Пресс-центр", uz: "Matbuot markazi", en: "Press center" },
  bankNews: { ru: "Новости банка", uz: "Bank yangiliklari", en: "Bank news" },
  allNews: { ru: "Все новости", uz: "Barcha yangiliklar", en: "All news" },
  products: { ru: "Продукты", uz: "Mahsulotlar", en: "Products" },
  rates: { ru: "Курсы валют", uz: "Valyuta kurslari", en: "Exchange rates" },
  converter: { ru: "Конвертер", uz: "Konverter", en: "Converter" },
  currency: { ru: "Валюта", uz: "Valyuta", en: "Currency" },
  rateUzs: { ru: "Курс, сум", uz: "Kurs, so‘m", en: "Rate, UZS" },
  buy: { ru: "Покупка", uz: "Sotib olish", en: "Buy" },
  sell: { ru: "Продажа", uz: "Sotish", en: "Sell" },
  cbu: { ru: "Курс ЦБ", uz: "MB kursi", en: "CBU rate" },
  updated: { ru: "Обновлено", uz: "Yangilangan", en: "Updated" },
  haveLabel: { ru: "У меня есть", uz: "Menda bor", en: "I have" },
  wantLabel: { ru: "Хочу получить", uz: "Olmoqchiman", en: "I want" },
  allRates: { ru: "Все курсы", uz: "Barcha kurslar", en: "All rates" },
  calculator: { ru: "Калькулятор", uz: "Kalkulyator", en: "Calculator" },
  calcTitleA: { ru: "Рассчитайте", uz: "O‘z foydangizni", en: "Calculate" },
  calcTitleB: { ru: "свою выгоду", uz: "hisoblang", en: "your benefit" },
  offers: { ru: "Спецпредложения", uz: "Maxsus takliflar", en: "Special offers" },
  more: { ru: "Подробнее", uz: "Batafsil", en: "Details" },
  sum: { ru: "сум", uz: "so‘m", en: "UZS" },
  rate: { ru: "Ставка", uz: "Stavka", en: "Rate" },
  term: { ru: "Срок", uz: "Muddat", en: "Term" },
  perYear: { ru: "годовых", uz: "yillik", en: "per year" },
  live: { ru: "Онлайн-курс", uz: "Onlayn kurs", en: "Live rate" },
  prev: { ru: "Назад", uz: "Orqaga", en: "Previous" },
  next: { ru: "Вперёд", uz: "Oldinga", en: "Next" },
  slide: { ru: "Слайд", uz: "Slayd", en: "Slide" },
  alsoFits: { ru: "Вам также подойдёт", uz: "Sizga ham mos keladi", en: "Also suitable for you" },
  // trust facts (data/aboutSection.ts → ABOUT_OVERVIEW.stats)
  founded: { ru: "год основания", uz: "tashkil etilgan yil", en: "year founded" },
  offices: { ru: "офисов и центров банковских услуг", uz: "ofis va bank xizmatlari markazi", en: "offices and banking centres" },
  scanQr: { ru: "Наведите камеру телефона, чтобы скачать", uz: "Yuklab olish uchun telefon kamerasini qarating", en: "Point your phone camera to download" },
  download: { ru: "Скачать приложение", uz: "Ilovani yuklab olish", en: "Download the app" },
} satisfies Record<string, Record<Language, string>>;

export type TextKey = keyof typeof T;

export function t(lang: Language, key: TextKey): string {
  return T[key][lang] ?? T[key].ru;
}

/**
 * Trust facts of the heroes: the founding year is fixed; the rating and the number of offices come from the CMS
 * (hero.ratingValue / ratingLabel, «Офисы и банкоматы»). Facts without data are skipped.
 */
export function trustFacts(lang: Language, cms: { ratingValue: string; ratingLabel: string; officeCount: number }) {
  const facts: { value: string; count?: number; label: string }[] = [
    { value: "1994", count: 1994, label: t(lang, "founded") },
  ];
  if (cms.ratingValue) facts.push({ value: cms.ratingValue, label: cms.ratingLabel });
  if (cms.officeCount > 0) facts.push({ value: String(cms.officeCount), count: cms.officeCount, label: t(lang, "offices") });
  return facts;
}

const MONTHS: Record<Language, string[]> = {
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

/** «03.09.2026» → { day: "03", rest: "сентября 2026" }; «19 ноября 2026» → { day: "19", rest: "ноября 2026" }. */
export function splitDate(date: string, lang: Language): { day: string; rest: string; full: string } {
  const d = (date || "").trim();
  const dotted = d.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (dotted) {
    const month = MONTHS[lang][Number(dotted[2]) - 1] ?? dotted[2];
    const rest = `${month} ${dotted[3]}`;
    return { day: dotted[1].padStart(2, "0"), rest, full: `${dotted[1]} ${rest}` };
  }
  const spaced = d.match(/^(\d{1,2})\s+(.+)$/);
  if (spaced) return { day: spaced[1].padStart(2, "0"), rest: spaced[2], full: d };
  return { day: d.split(/\s+/)[0] || "", rest: d.split(/\s+/).slice(1).join(" "), full: d };
}

/** Splits a headline so the last word(s) can be accented: 4+ words → last two, otherwise the last one. */
export function splitAccent(title: string): { head: string; tail: string } {
  const words = (title || "").trim().split(/\s+/).filter(Boolean);
  if (words.length < 2) return { head: "", tail: words.join(" ") };
  const n = words.length >= 4 ? 2 : 1;
  return { head: words.slice(0, -n).join(" "), tail: words.slice(-n).join(" ") };
}

export const fmtNum = (n: number, digits?: number) =>
  n.toLocaleString("ru-RU", {
    maximumFractionDigits: digits ?? 2,
    minimumFractionDigits: digits ?? (n % 1 === 0 ? 0 : 2),
  });

export const fmtMoney = (n: number) => Math.round(n).toLocaleString("ru-RU");

/** 1 000 000 → «1 млн», 5 000 000 000 → «5 млрд». */
export function fmtShort(n: number, lang: Language): string {
  const unit = (ru: string, uz: string, en: string) => (lang === "uz" ? uz : lang === "en" ? en : ru);
  if (n >= 1e9) return `${fmtNum(n / 1e9)} ${unit("млрд", "mlrd", "bn")}`;
  if (n >= 1e6) return `${fmtNum(n / 1e6)} ${unit("млн", "mln", "m")}`;
  return fmtMoney(n);
}

export const pad2 = (n: number) => String(n).padStart(2, "0");

/** CSS custom properties for `style` (React's CSSProperties has no index signature for them). */
export const vars = (o: Record<string, string | number>) => o as CSSProperties;

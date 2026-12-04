import type { ReactNode } from "react";
import { bcFont } from "../font";
import type { BcHowStep } from "../TypeBlocks";

/** Font + white page background shared by every business-credit page. */
export function PageFrame({ children }: { children: ReactNode }) {
  return <div className={`${bcFont.className} bg-white`}>{children}</div>;
}

export const HOWTO_IMAGE = "/images/business-credits/howto-money-box.jpg";
export const CALC_IMAGE = "/images/business-credits/calculator-bg.jpg";

export const DOCS_PENDING = {
  title: "Документы",
  items: [
    { title: "Перечень документов уточняется у менеджера", hint: "Список для программы не опубликован" },
  ],
} as const;

const APPLY = "#apply";

/** Four-step "how to get it" cycle; the pages override the texts that differ. */
export function howToSteps(over: Partial<Record<0 | 1 | 2 | 3, Partial<BcHowStep>>> = {}): BcHowStep[] {
  const base: BcHowStep[] = [
    { title: "Оставьте заявку", text: "Онлайн-форма на сайте — для компаний и ИП", link: { label: "Узнать больше", href: APPLY } },
    { title: "Рассмотрение", text: "Банк изучит заявку и запросит документы", link: { label: "Подробнее", href: "#docs" } },
    { title: "Оценка обеспечения", text: "Оценка залога: недвижимость или транспорт", link: { label: "Наши филиалы и офисы", href: "/filialy" } },
    { title: "Оформление", text: "Подписание кредитного договора и договора залога", link: { label: "Подробнее", href: "#docs" } },
  ];
  return base.map((s, i) => ({ ...s, ...(over[i as 0 | 1 | 2 | 3] ?? {}) }));
}

export const FAQ_GENERIC = [
  "Кто может получить кредит?",
  "Какая ставка по кредиту?",
  "Как работает возобновляемая кредитная линия?",
  "Что можно оставить в залог?",
  "Можно ли получить кредит, если бизнесу меньше 12 месяцев?",
  "На какой срок выдаётся кредит?",
  "Какие документы нужны для заявки?",
];

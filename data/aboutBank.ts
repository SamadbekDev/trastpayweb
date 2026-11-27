/**
 * «О банке» — structure of the 23 frames of the Figma section «Разделы о банке» (node 2626:58898).
 * The overview lives at /o-banke, the 22 section pages at /o-banke/<slug>.
 * (Russian is the design language; ru → this design, uz / en keep the older template, see components/about-bank/AboutBankRoute.)
 */

export type AbGroupId =
  | "about"
  | "strategy"
  | "governance"
  | "reputation"
  | "documents"
  | "compliance"
  | "career"
  | "requisites";

export type AbIconName =
  | "target"
  | "clock"
  | "trending-up"
  | "clipboard-list"
  | "shield-check"
  | "users"
  | "scale"
  | "network"
  | "search-check"
  | "eye"
  | "building"
  | "chart"
  | "award"
  | "file-check"
  | "shield-alert"
  | "circle-equal"
  | "graduation-cap";

/** Hero art: a blue icon tile with rings (most pages) or a picture box cut out of the frame (400×260). */
export type AbArt = { icon: AbIconName } | { picture: string };

export type AbPage = {
  slug: string;
  group: AbGroupId;
  title: string;
  subtitle: string;
  art: AbArt;
};

export const AB_BASE = "/o-banke";

export const AB_GROUPS: { id: AbGroupId; title: string }[] = [
  { id: "about", title: "О банке" },
  { id: "strategy", title: "Стратегия" },
  { id: "governance", title: "Управление" },
  { id: "reputation", title: "Репутация" },
  { id: "documents", title: "Документы" },
  { id: "compliance", title: "Комплаенс" },
  { id: "career", title: "Карьера" },
  { id: "requisites", title: "Реквизиты" },
];

const IMG = "/images/about-bank";

export const AB_PAGES: AbPage[] = [
  {
    slug: "missiya",
    group: "about",
    title: "Миссия и ценности",
    subtitle: "Цель, задачи и принципы, на которых банк строит бизнес.",
    art: { icon: "target" },
  },
  {
    slug: "istoriya",
    group: "about",
    title: "История",
    subtitle: "Ключевые события за более чем 30 лет работы банка.",
    art: { icon: "clock" },
  },
  {
    slug: "strategiya",
    group: "strategy",
    title: "Стратегия развития 2022–2026",
    subtitle: "Стратегические цели и приоритетные направления банка.",
    art: { icon: "trending-up" },
  },
  {
    slug: "biznes-plan",
    group: "strategy",
    title: "Бизнес-план 2026",
    subtitle: "Основные направления развития, утверждённые Советом Банка 28.11.2025.",
    art: { icon: "clipboard-list" },
  },
  {
    slug: "politika-kachestva",
    group: "strategy",
    title: "Политика качества",
    subtitle: "Цели банка в области качества и обязательства руководства.",
    art: { icon: "shield-check" },
  },
  {
    slug: "pravlenie",
    group: "governance",
    title: "Правление",
    subtitle: "Члены Правления, их зоны ответственности и график приёма граждан.",
    art: { icon: "users" },
  },
  {
    slug: "komitety",
    group: "governance",
    title: "Комитеты и комиссии",
    subtitle: "Кредитная комиссия, комитет по ликвидности и комитеты при Совете Банка.",
    art: { icon: "scale" },
  },
  {
    slug: "struktura",
    group: "governance",
    title: "Структурные подразделения",
    subtitle: "31 подразделение головного офиса, сгруппированное по направлениям.",
    art: { icon: "network" },
  },
  {
    slug: "vnutrenniy-audit",
    group: "governance",
    title: "Внутренний аудит",
    subtitle: "Проверка внутреннего контроля, надёжности учёта и соблюдения законодательства.",
    art: { icon: "search-check" },
  },
  {
    slug: "revizor",
    group: "governance",
    title: "Ревизор банка",
    subtitle: "Информация о ревизоре банка.",
    art: { icon: "eye" },
  },
  {
    slug: "dochernie",
    group: "governance",
    title: "Дочерние предприятия",
    subtitle: "Компании, входящие в группу банка.",
    art: { icon: "building" },
  },
  {
    slug: "reytingi",
    group: "reputation",
    title: "Рейтинги",
    subtitle: "Кредитные рейтинги международных и национальных агентств.",
    art: { icon: "chart" },
  },
  {
    slug: "nagrady",
    group: "reputation",
    title: "Награды и достижения",
    subtitle: "Профессиональные награды банка с 1998 года.",
    art: { icon: "award" },
  },
  {
    slug: "ustav",
    group: "documents",
    title: "Устав банка",
    subtitle: "Действующая редакция устава и изменения к нему.",
    art: { picture: `${IMG}/hero-ustav.jpg` },
  },
  {
    slug: "litsenzii",
    group: "documents",
    title: "Лицензии",
    subtitle: "Лицензия Центрального банка на банковскую деятельность.",
    art: { icon: "file-check" },
  },
  {
    slug: "pravoustanavlivayushchie-dokumenty",
    group: "documents",
    title: "Правоустанавливающие документы",
    subtitle: "Сведения о юридическом лице и выписка из реестра банков.",
    art: { picture: `${IMG}/hero-pravoustanavlivayushchie.jpg` },
  },
  {
    slug: "antikorruptsiya",
    group: "compliance",
    title: "Противодействие коррупции",
    subtitle: "Антикоррупционная политика и горячая линия комплаенс-офицера.",
    art: { icon: "shield-alert" },
  },
  {
    slug: "gendernaya-politika",
    group: "compliance",
    title: "Гендерная политика",
    subtitle: "Принципы гендерного равенства в банке.",
    art: { icon: "circle-equal" },
  },
  {
    slug: "kadrovaya-politika",
    group: "career",
    title: "Кадровая политика",
    subtitle: "Принципы работы с персоналом и развития команды.",
    art: { icon: "graduation-cap" },
  },
  {
    slug: "vakansii",
    group: "career",
    title: "Вакансии",
    subtitle: "Открытые позиции и анкета для отправки резюме.",
    art: { picture: `${IMG}/hero-vakansii.jpg` },
  },
  {
    slug: "rekvizity",
    group: "requisites",
    title: "Реквизиты банка",
    subtitle: "Банковские реквизиты головного офиса.",
    art: { picture: `${IMG}/hero-rekvizity.jpg` },
  },
  {
    slug: "filialy",
    group: "requisites",
    title: "Офисы и филиалы",
    subtitle: "Адреса и телефоны всех офисов банковских услуг.",
    art: { picture: `${IMG}/hero-filialy.jpg` },
  },
];

export const abPage = (slug: string) => AB_PAGES.find((p) => p.slug === slug);
export const abGroup = (id: AbGroupId) => AB_GROUPS.find((g) => g.id === id)!;
export const abHref = (slug: string) => `${AB_BASE}/${slug}`;

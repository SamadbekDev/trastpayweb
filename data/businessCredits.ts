/**
 * «Кредиты для бизнеса» — юр. лица и ИП (Figma: «Юр продукты — новые типы страниц»).
 * The catalog page (type 0) and the product pages (types 1–6) are built from this data;
 * the Figma frame is the reference ("Эталон"), the other products move to a type by table.
 * Russian only for now — the Figma frames have no uz/en variants.
 */

export const BC_BASE = "/biznes/kredity";

/** Icon keys resolved to lucide icons in components/business-credits/icons.ts */
export type BcIcon =
  | "wallet"
  | "trending"
  | "truck"
  | "invoice"
  | "refresh"
  | "factory";

/* ───────────── Catalog (type 0) ───────────── */

export const CATALOG_HERO = {
  tag: "Юридическим лицам и ИП",
  title: "Кредиты и\nфинансирование\nдля бизнеса",
  text: "15 программ: оборотные средства, инвестиции, транспорт, отраслевые программы и факторинг. Подберём решение под задачу бизнеса.",
  primary: { label: "Подобрать кредит", href: "#lead" },
  secondary: { label: "Все программы", href: "#programs" },
  stats: [
    { value: "до 10 млрд сум", label: "сумма кредита" },
    { value: "от 13%", label: "ставка в валюте" },
    { value: "до 60 мес.", label: "срок кредита" },
  ],
  image: "/images/business-credits/hero-card-phone.jpg",
} as const;

export const CATALOG_TASKS: { id: string; label: string; icon: BcIcon; group: string }[] = [
  { id: "working", label: "Пополнить оборот", icon: "wallet", group: "working" },
  { id: "invest", label: "Инвестировать в развитие", icon: "trending", group: "invest" },
  { id: "transport", label: "Купить транспорт", icon: "truck", group: "transport" },
  { id: "factoring", label: "Получить оплату раньше", icon: "invoice", group: "transport" },
  { id: "refinance", label: "Перекредитоваться", icon: "refresh", group: "transport" },
  { id: "industry", label: "Отраслевые программы", icon: "factory", group: "industry" },
];

export const CATALOG_POPULAR = [
  {
    title: "Андеррайтер",
    text: "Оборотный кредит до 10 млрд сум\nна срок до 36 мес. Возобновляемая линия",
    href: `${BC_BASE}/underwriter`,
    image: "/images/business-credits/popular-underwriter.jpg",
  },
  {
    title: "Автокредит для бизнеса",
    text: "Легковые, грузовые авто и автобусы\nот официальных дилеров. От 22% годовых",
    href: `${BC_BASE}/avtokredit`,
    image: "/images/business-credits/popular-auto.jpg",
  },
  {
    title: "Кредит «Express»",
    text: "До 10 млрд сум,\nв том числе наличными",
    href: "/biznes/express",
    image: "/images/business-credits/popular-express.jpg",
  },
  {
    title: "Факторинг",
    text: "Деньги за отгруженный товар сразу.\nДисконт от 2%",
    href: `${BC_BASE}/faktoring`,
    image: "/images/business-credits/popular-factoring.jpg",
  },
  {
    title: "Бизнес Валюта",
    text: "До 100 000 USD\nот 13% годовых",
    href: "#programs",
    image: "/images/business-credits/popular-currency.jpg",
  },
] as const;

export interface CatalogProgram {
  title: string;
  chips: string[];
  href: string;
}

export interface CatalogGroup {
  id: string;
  title: string;
  icon: BcIcon;
  programs: CatalogProgram[];
}

export const CATALOG_GROUPS: CatalogGroup[] = [
  {
    id: "working",
    title: "Оборотные средства",
    icon: "wallet",
    programs: [
      { title: "Андеррайтер", chips: ["до 10 млрд сум", "от 22%", "до 36 мес."], href: `${BC_BASE}/underwriter` },
      { title: "Кредит «Express»", chips: ["до 10 млрд сум", "от 21%", "до 60 мес."], href: "/biznes/express" },
      { title: "Партнёр бизнеса", chips: ["до 3 млрд сум", "20–23%", "до 36 мес."], href: "/biznes/partnyer-biznesa" },
      { title: "Пополнение оборотного капитала", chips: ["от 24% в сумах", "от 12% в валюте", "до 24 мес."], href: "/biznes/oborotnyy-kapital" },
      { title: "Бизнес Валюта", chips: ["до 100 000 USD", "от 13%", "до 36 мес."], href: "#" },
      { title: "Кредит для участников биржи", chips: ["до 1 млрд сум", "от 22%", "до 12 мес."], href: "#" },
    ],
  },
  {
    id: "invest",
    title: "Инвестиции и развитие",
    icon: "trending",
    programs: [
      { title: "Инвестиционный кредит", chips: ["до 70% проекта", "от 24%", "до 60 мес."], href: `${BC_BASE}/investicionnyj` },
      { title: "Развитие бизнеса и новые рабочие места", chips: ["условия программы"], href: "/biznes/kredit-rabochiye-mesta" },
      { title: "Capital house", chips: ["условия программы"], href: "/biznes/capital-house" },
      { title: "Строительство «Янги Узбекистон»", chips: ["ставка ЦБ + 2%", "до 18 мес."], href: "/biznes/yangi-uzbekiston" },
      { title: "Зелёное финансирование", chips: ["условия программы"], href: "/biznes/zelenoe-finansirovanie" },
    ],
  },
  {
    id: "industry",
    title: "Отраслевые программы",
    icon: "factory",
    programs: [
      { title: "Кредит для туризма", chips: ["до 60 мес.", "компенсация «2+3»"], href: `${BC_BASE}/turizm` },
      { title: "Текстильные предприятия", chips: ["от 16% в сумах", "от 6% в валюте"], href: "/biznes/tekstil-revolver" },
      { title: "Кредит для экспортёров", chips: ["маржа от 2%", "до 36 мес."], href: "/biznes/eksport-oborotnye" },
    ],
  },
];

export const CATALOG_TRANSPORT = {
  title: "Транспорт для бизнеса",
  text: "Prestij Avto и Avto Start — легковые, грузовые авто и автобусы у официальных дилеров",
  stats: [
    { value: "22–24%", label: "ставка" },
    { value: "до 60 мес.", label: "срок" },
    { value: "от 0%", label: "первый взнос" },
  ],
  cta: { label: "Подобрать транспорт", href: `${BC_BASE}/avtokredit` },
} as const;

export const CATALOG_SIDE_CARDS: {
  icon: BcIcon;
  title: string;
  text: string;
  chips: string[];
  href: string;
}[] = [
  {
    icon: "invoice",
    title: "Факторинг",
    text: "Банк выкупит дебиторскую задолженность — деньги за поставку сразу, без залога.",
    chips: ["до 90 дней", "дисконт от 2%", "без залога"],
    href: `${BC_BASE}/faktoring`,
  },
  {
    icon: "refresh",
    title: "Рефинансирование",
    text: "Перенесите кредит другого банка в Трастбанк и снизьте ставку.",
    chips: ["до 10 млрд сум", "от 20%", "льгота до 12 мес."],
    href: `${BC_BASE}/refinans`,
  },
];

export const CATALOG_LEAD = {
  title: "Подберём кредит под задачу бизнеса",
  text: "Оставьте контакты — менеджер перезвонит, уточнит задачу и предложит подходящую программу.",
  tabs: ["Юридическое лицо", "ИП"],
  companyPlaceholder: "Название компании или ИНН",
  phonePlaceholder: "+998 __ ___ __ __",
  phoneLabel: "Телефон",
  submit: "Подобрать кредит",
  consent: "Нажимая кнопку, вы соглашаетесь на обработку персональных данных",
} as const;

export const CATALOG_FAQ = [
  "Какой кредит выбрать для пополнения оборотных средств?",
  "Чем возобновляемая линия отличается от обычного кредита?",
  "Могут ли получить кредит ИП?",
  "Что можно оставить в залог?",
  "Можно ли получить кредит, если бизнесу меньше 12 месяцев?",
  "Сколько рассматривается заявка?",
  "Какие документы нужны для заявки?",
];

export const BC_APP_BANNER = {
  title: "Trastbank Business",
  text: "Трастбанк Бизнес»: ваш финансовый директор в кармане",
  primary: { label: "Скачать приложение", href: "#" },
  secondary: { label: "Узнать больше", href: "/biznes" },
  image: "/images/business-credits/app-banner-phone.jpg",
} as const;

/**
 * «Акционерам и инвесторам» — structure of the 15 pages designed in Figma («Разделы акционерам и инвесторам»).
 * The overview lives at /aktsioneram; the 14 section pages live at /aktsioneram/<slug>
 * (old pages migrated from trustbank.uz keep their own slugs, e.g. /aktsioneram/soviet).
 */

export type InvArt = {
  /** CMS «Изображения сайта» slot id of the hero picture (e.g. "investors.dividendy"). */
  src: string;
  /** Box of the 3D picture inside the 1280×326 hero, in px of the 1440 frame (left/top from the hero's top-left corner). */
  left: number;
  top: number;
  width: number;
  /** Set when the design stretches the picture (two frames do): height of the box in px. */
  height?: number;
  /** The Figma frame keeps the dashed placeholder outline of the image component on a few pages. */
  dashed?: boolean;
};

export type InvGroupId = "fin" | "cap" | "gov" | "meet" | "disc" | "support";

export type InvPage = {
  slug: string;
  group: InvGroupId;
  title: string;
  subtitle: string;
  art: InvArt;
  /** Hero heading is set in Inter on this one page of the design. */
  titleInter?: boolean;
  /** Max width of the hero subtitle in px (the design breaks one subtitle early). */
  subtitleWidth?: number;
};

export const INV_BASE = "/aktsioneram";

export const INV_GROUPS: { id: InvGroupId; title: string }[] = [
  { id: "fin", title: "Финансовые результаты" },
  { id: "cap", title: "Акции и капитал" },
  { id: "gov", title: "Корпоративное управление" },
  { id: "meet", title: "Собрания акционеров" },
  { id: "disc", title: "Раскрытие информации" },
  { id: "support", title: "Поддержка инвесторов" },
];


/** Hero art boxes are measured from the frames: the 422×300 cut-out is scaled 0.95 / 0.89 / 0.87 and centred vertically. */
export const INV_PAGES: InvPage[] = [
  {
    slug: "finansovaya-otchetnost",
    group: "fin",
    title: "Финансовая отчётность и аудит",
    subtitle: "Годовые отчёты независимых аудиторов и промежуточная отчётность банка с 2015 года.",
    art: { src: "investors.finansovaya-otchetnost", left: 847, top: 21, width: 401 },
  },
  {
    slug: "otchety-emitenta",
    group: "fin",
    title: "Отчёты эмитента",
    subtitle: "Квартальные и годовые отчёты эмитента ценных бумаг.",
    art: { src: "investors.otchety-emitenta", left: 864, top: 33, width: 366 },
  },
  {
    slug: "struktura-kapitala",
    group: "cap",
    title: "Структура капитала",
    subtitle: "Уставный капитал, структура владения и крупные акционеры банка.",
    art: { src: "investors.struktura-kapitala", left: 864, top: 33, width: 366, dashed: true },
  },
  {
    slug: "emissii-cennyh-bumag",
    group: "cap",
    title: "Эмиссии ценных бумаг",
    subtitle: "Решения о выпуске и проспекты эмиссий акций, облигации и депозитные сертификаты.",
    art: { src: "investors.emissii-cennyh-bumag", left: 864, top: 33, width: 366 },
  },
  {
    slug: "dividendy",
    group: "cap",
    title: "Дивиденды и распределение прибыли",
    subtitle: "Доход по акциям, выплаченные дивиденды и решения о распределении прибыли.",
    art: { src: "investors.dividendy", left: 864, top: 33, width: 366 },
  },
  {
    slug: "vykup-akcij",
    group: "cap",
    title: "Выкуп акций",
    subtitle: "Порядок приобретения банком собственных акций.",
    art: { src: "investors.vykup-akcij", left: 860, top: 30, width: 376 },
  },
  {
    slug: "nabljudatelnyj-sovet",
    group: "gov",
    title: "Наблюдательный совет",
    subtitle: "Состав Наблюдательного совета банка.",
    art: { src: "investors.nabljudatelnyj-sovet", left: 864, top: 33, width: 366 },
  },
  {
    slug: "affilirovannye-lica",
    group: "gov",
    title: "Аффилированные лица",
    subtitle: "Организации, в которых банку принадлежит доля, и связанные лица.",
    art: { src: "investors.affilirovannye-lica", left: 860, top: 33, width: 365 },
  },
  {
    slug: "korporativnye-dokumenty",
    group: "gov",
    title: "Корпоративные документы",
    subtitle: "Положения об органах управления, внутренний контроль и Кодекс корпоративного управления.",
    art: { src: "investors.korporativnye-dokumenty", left: 847, top: 20, width: 402 },
    subtitleWidth: 515,
  },
  {
    slug: "comply-or-explain",
    group: "gov",
    title: "Оценка Comply or Explain",
    subtitle: "Результаты оценки системы корпоративного управления по годам.",
    art: { src: "investors.comply-or-explain", left: 864, top: 33, width: 366 },
  },
  {
    slug: "obshchie-sobraniya",
    group: "meet",
    title: "Общие собрания акционеров",
    subtitle: "Объявления, повестки и материалы годовых и внеочередных собраний.",
    art: { src: "investors.obshchie-sobraniya", left: 863, top: 32, width: 368 },
    titleInter: true,
  },
  {
    slug: "sushchestvennye-fakty",
    group: "disc",
    title: "Существенные факты",
    subtitle: "Реестр существенных фактов в деятельности эмитента.",
    art: { src: "investors.sushchestvennye-fakty", left: 847, top: 33, width: 401, height: 261 },
  },
  {
    slug: "analiticheskie-obzory",
    group: "disc",
    title: "Аналитические обзоры",
    subtitle: "Аналитические материалы о результатах банка.",
    art: { src: "investors.analiticheskie-obzory", left: 847, top: 21, width: 400 },
  },
  {
    slug: "goryachaya-liniya",
    group: "support",
    title: "Горячая линия и контакты",
    subtitle: "Контакты для акционеров и инвесторов, частые вопросы.",
    art: { src: "investors.goryachaya-liniya", left: 847, top: 33, width: 398, height: 260 },
  },
];

export const INV_OVERVIEW = { title: "Обзор для инвесторов", href: INV_BASE };

export const invHref = (slug: string) => `${INV_BASE}/${slug}`;
export const invGroup = (id: InvGroupId) => INV_GROUPS.find((g) => g.id === id)!;
export const invPage = (slug: string) => INV_PAGES.find((p) => p.slug === slug);

/** Reading order used by «Предыдущий / Следующий раздел»: overview, then the 14 pages. */
export const INV_ORDER: { title: string; href: string }[] = [
  INV_OVERVIEW,
  ...INV_PAGES.map((p) => ({ title: p.title, href: invHref(p.slug) })),
];

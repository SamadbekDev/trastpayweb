export type Language = "ru" | "uz" | "en";

export interface I18nText {
  ru: string;
  uz: string;
  en: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeaderChip {
  id: string;
  label: string;
}

/** The site header is static (data/staticShell); only the call-centre phone comes from the CMS requisites. */
export interface HeaderConfig {
  logo?: string;
  logoText?: string;
  navItems?: NavItem[];
  utilityLinks?: NavItem[];
  loginButtonText?: string;
  menuButtonText?: string;
  chips?: HeaderChip[];
}

export interface HeroSideCard {
  id: string;
  title: I18nText;
  subtitle?: I18nText;
  badge?: I18nText;
}

export interface HeroConfig {
  title: I18nText;
  subtitle: I18nText;
  buttonText: I18nText;
  buttonHref?: string;
  /** Up to two cards next to the banner (the 2nd one is the bonus-rate card). */
  sideCards?: HeroSideCard[];
  /** Rating in the trust facts («B+/B»). */
  ratingValue?: string;
  ratingLabel?: I18nText;
}

export interface ProductItem {
  id: string;
  label: I18nText;
  icon: string;
  href?: string;
}

export interface ProductsConfig {
  title: I18nText;
  items: ProductItem[];
}

export interface CurrencyRateItem {
  id: string;
  code: string;
  name: I18nText;
  flag?: string;
  /** Bank buys the currency, UZS */
  buy: number;
  /** Bank sells the currency, UZS */
  sell: number;
  /** Central bank rate, UZS */
  cbu: number;
}

/** Currency rates of «/» (converter) and /valyuta (table). */
export interface CurrencyConfig {
  title: I18nText;
  /** «19.11.2026 · 09:00» */
  updatedAt: string;
  rates: CurrencyRateItem[];
}

export interface OfferSlide {
  id: string;
  tag: I18nText;
  title: I18nText;
  image: string;
  ctaText: I18nText;
  href?: string;
}

export interface OffersConfig {
  title: I18nText;
  slides: OfferSlide[];
}

/** Press-centre filter of a news item. */
export type NewsType = "news" | "announcement" | "property";

export interface NewsItem {
  id: string;
  title: I18nText;
  /** Label on the card («Новости», «Пресс-релизы», …) */
  category: I18nText;
  /** «dd.mm.yyyy» or free text */
  date: string;
  /** External / custom link; empty → the item's own page /press-tsentr/novosti/<id> */
  href?: string;
  /** Card picture (CMS media) */
  image?: string;
  type?: NewsType;
  /** Short lead on the cards */
  summary?: I18nText;
  /** Full text of the article page; blank lines split paragraphs */
  body?: I18nText;
  /** Also shown in the home page slider (default: yes) */
  showOnHome?: boolean;
}

export interface NewsPromo {
  title: I18nText;
  subtitle: I18nText;
  ctaText: I18nText;
  href?: string;
  image?: string;
}

export interface NewsConfig {
  title: I18nText;
  items: NewsItem[];
  promo: NewsPromo;
}

export type CalcModeId = "deposit" | "credit" | "auto" | "mortgage";

/** One tab of the home calculator; all numbers come from the CMS. */
export interface CalculatorMode {
  enabled: boolean;
  /** Annual rate, % */
  baseRate: number;
  amountMin: number;
  amountMax: number;
  amountDefault: number;
  termMinMonths: number;
  termMaxMonths: number;
  termDefaultMonths: number;
  /** Deposit: +% for the top-up option */
  topUpBonus?: number;
  /** Deposit: −% for the partial-withdrawal option */
  partialPenalty?: number;
  /** Loans: −% for salary clients */
  salaryDiscount?: number;
  /** Loans: −% for non-working pensioners */
  pensionerDiscount?: number;
}

export type CalculatorConfig = { disclaimer: I18nText } & Partial<Record<CalcModeId, CalculatorMode>>;

/** «Контакты и реквизиты» → /kontakty and the header phone. */
export interface Requisites {
  /** «1287, +998 78 140-00-88»: the first number is the header phone */
  callCenter: string;
  helpline?: string;
  fax?: string;
  email?: string;
  address?: I18nText;
  workHours?: I18nText;
  mfo?: string;
  inn?: string;
  oked?: string;
  swift?: string;
}

/** CMS footer (contacts); link columns and captions are static (data/staticShell). */
export interface CmsFooterConfig {
  phones: { id: string; number: string; note?: I18nText }[];
  social: { id: string; label: string; href: string; icon?: string }[];
  copyright?: I18nText;
  license?: I18nText;
  requisites?: Requisites;
}

export interface AppBannerConfig {
  title: I18nText;
  text: I18nText;
  primary: I18nText;
  primaryHref: string;
  /** Caption above the title («— TRASTPAY»); also the 2nd hero button. */
  eyebrow?: I18nText;
  /** Store buttons (Android / iOS); also the footer app block. */
  stores?: { id: string; platform?: "android" | "ios" | string; label: I18nText; url: string }[];
  /** Caption next to the QR code. */
  qrText?: I18nText;
  /** The two Trastpay phones on the right. */
  phonesImage?: string;
}

/* ---------- footer as rendered (static shell + CMS contacts, localized) ---------- */

export interface FooterLink {
  id: string;
  label: string;
  href: string;
}

export interface FooterColumn {
  id: string;
  title?: string;
  links: FooterLink[];
}

export interface FooterPhone {
  id: string;
  number: string;
  note: string;
}

export interface FooterSocial {
  id: string;
  label: string;
  href: string;
  icon?: string;
}

export interface FooterQr {
  id: string;
  label: string;
  url: string;
}

export interface FooterConfig {
  phones: FooterPhone[];
  socialLabel: string;
  social: FooterSocial[];
  columns: FooterColumn[];
  mobileTitle: string;
  qr: FooterQr[];
  copyright: string;
  license: string;
}

export interface Vacancy {
  id: string;
  title: I18nText;
  department?: I18nText;
  location?: I18nText;
  employment?: I18nText;
  description?: I18nText;
  /** One requirement per line */
  requirements?: I18nText;
  active?: boolean;
}

/** /vakansii and «О банке → Вакансии» (CMS «Вакансии») */
export interface VacanciesConfig {
  intro?: I18nText;
  criteria?: I18nText[];
  items?: Vacancy[];
  /** The bank's application form (uploaded file or link) */
  formFile?: string;
  formFileLabel?: I18nText;
}

export interface DocumentLink {
  id: string;
  title: I18nText;
  /** Uploaded file or link; empty → plain text */
  href?: string;
}

/** /dokumenty (CMS «Документы») */
export interface DocumentsConfig {
  categories?: { id: string; title: I18nText; items?: DocumentLink[] }[];
  openData?: { id: string; title: I18nText; formats?: string; href?: string }[];
  /** /blanki — sample forms and standard agreements, grouped. */
  blanks?: { id: string; title: I18nText; items?: DocumentLink[] }[];
}

/** GET /content/published */
export interface HomePageConfig {
  vacancies?: VacanciesConfig;
  documents?: DocumentsConfig;
  hero?: HeroConfig;
  products?: ProductsConfig;
  currency?: CurrencyConfig;
  offers?: OffersConfig;
  news?: NewsConfig;
  calculator?: CalculatorConfig;
  appBanner?: AppBannerConfig;
  footer?: CmsFooterConfig;
  /** Number of offices in «Офисы и банкоматы» (hero trust facts). */
  officeCount?: number;
}

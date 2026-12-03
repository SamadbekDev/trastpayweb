/**
 * Corporate / informational pages from the CMS (GET /content/published/pages/:key), as used by the components:
 * after `localizeDeep` every text is a plain string of the current language.
 */

export type PageSectionKey = "business" | "about" | "investors" | "appeals";

export type TextItem = { id: string; text: string };
export type PageDoc = { id: string; title: string; meta: string; href: string; tags?: string[] };
export type PageYearDocs = { id: string; year: string; docs: PageDoc[] };

/* ---------- /aktsioneram ---------- */
export interface InvestorsContent {
  finReports: PageYearDocs[];
  issuerReports: PageYearDocs[];
  capitalStats: { id: string; value: string; label: string }[];
  capitalSplit: { id: string; label: string; pct: number; text: string; color: string }[];
  over20: { id: string; name: string; share: string; count: string }[];
  over5: { id: string; name: string; share: string }[];
  shareIssues: PageDoc[];
  dividendRows: { id: string; label: string; values: TextItem[] }[];
  dividendBars: { id: string; year: string; value: number; active: boolean }[];
  profitDocs: PageDoc[];
  board: { id: string; name: string; role: string; chair: boolean }[];
  affiliates: { id: string; name: string; pct: number; text: string }[];
  affiliateKinds: { id: string; title: string; text: string }[];
  corporateDocs: PageDoc[];
  comply: PageYearDocs[];
  meetings: { id: string; day: string; year: string; kind: string; title: string; published: string; href: string }[];
  facts: { id: string; code: string; title: string; href: string }[];
  faq: TextItem[];
  /* the page texts (were hard-coded): overview, menu / heroes, captions, texts of each section page */
  overview: InvestorsOverviewTexts;
  nav: InvestorsNavTexts;
  ui: { home: string; sectionTitle: string; prev: string; next: string };
  pageTexts: InvestorsPageTexts;
}

type ValueLabel = { id: string; value: string; label: string };
type DocFilter = { id: string; filter: string; label: string };

export interface InvestorsNavTexts {
  overviewTitle: string;
  groups: { id: string; title: string }[];
  /** id = page slug */
  pages: { id: string; title: string; subtitle: string }[];
}

export interface InvestorsOverviewTexts {
  eyebrow: string;
  title: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  kpi: ValueLabel[];
  sectionsEyebrow: string;
  sectionsLead: string;
  groupsEyebrow: string;
  groups: { id: string; title: string; cards: { id: string; slug: string; icon: string; title: string; text: string }[] }[];
  finEyebrow: string;
  finTitle: string;
  finLead: string;
  finKpi: ValueLabel[];
  finSource: string;
  reportsEyebrow: string;
  reportsTitle: string;
  reportsAll: string;
  reportsMore: string;
  reports: { id: string; badge: string; title: string; meta: string; href: string }[];
  capitalEyebrow: string;
  capitalTitle: string;
  capitalPanel: string;
  capitalNote: string;
  capitalMore: string;
  dividendsPanel: string;
  dividendsLead: string;
  dividendsMore: string;
  eventsEyebrow: string;
  eventsTitle: string;
  meetingsPanel: string;
  meetingsMore: string;
  disclosurePanel: string;
  disclosureMore: string;
  hotlineEyebrow: string;
  hotlineTitle: string;
  hotlineLead: string;
  hotlineHref: string;
  callCta: string;
  askCta: string;
}

export interface InvestorsPageTexts {
  finReports: { title: string; lead: string; note: string; filters: DocFilter[] };
  issuerReports: { title: string; lead: string; tail: string; filters: DocFilter[] };
  comply: { title: string; lead: string; tail: string };
  capital: {
    title: string;
    lead: string;
    donutValue: string;
    donutLabel: string;
    splitNote: string;
    over20Title: string;
    over5Title: string;
    over5Note: string;
    colHolder: string;
    colShare: string;
    colCount: string;
  };
  securities: {
    sharesTitle: string;
    sharesLead: string;
    bondsTitle: string;
    bondsEmpty: string;
    certificatesTitle: string;
    certificatesEmpty: string;
    emptyTitle: string;
  };
  dividends: {
    title: string;
    lead: string;
    colIndicator: string;
    chartTitle: string;
    profitTitle: string;
    profitNote: string;
    contactsTitle: string;
    phones: ValueLabel[];
  };
  buyback: { title: string; text: string; steps: { id: string; title: string; text: string }[]; emptyTitle: string; emptyText: string };
  board: { title: string; lead: string; chair: string; member: string };
  affiliates: { title: string; lead: string; kindsTitle: string };
  corporateDocs: { title: string; lead: string; codeTitle: string; codeLinkTitle: string; codeLinkText: string };
  meetings: {
    title: string;
    lead: string;
    filterAll: string;
    filterAnnual: string;
    filterExtra: string;
    filterArchive: string;
    annual: string;
    extra: string;
    past: string;
    publishedLabel: string;
    cardNote: string;
    archiveNote: string;
  };
  facts: { title: string; lead: string; search: string; filters: TextItem[]; records: string };
  analytics: {
    title: string;
    imageStub: string;
    coverCaption: string;
    badge: string;
    year: string;
    reviewTitle: string;
    reviewText: string;
    reviewHref: string;
    read: string;
    emptyTitle: string;
    emptyText: string;
  };
  hotline: {
    contactsTitle: string;
    hotlineLabel: string;
    hotlinePhone: string;
    hotlineHours: string;
    securitiesLabel: string;
    securitiesPhone: string;
    securitiesExt: string;
    askTitle: string;
    askLead: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    emailLabel: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    sent: string;
    faqTitle: string;
    faqLead: string;
    faqAnswer: string;
  };
}

/* ---------- /o-banke ---------- */
export interface ManagementMember {
  id: string;
  name: string;
  position: string;
  duties: string;
  education: string;
  experience: string;
  hours: string;
  phone: string;
}

export interface AboutContent {
  management: { bookingUrl: string; members: ManagementMember[] };
  ratings: {
    value: string;
    source: string;
    title: string;
    text: string;
    history: { id: string; agency: string; date: string; rating: string; outlook: string }[];
    docs: PageDoc[];
  };
  businessPlan: { tasks: TextItem[]; archive: PageDoc[] };
  charterDocs: PageDoc[];
  legalDocs: PageDoc[];
}

/* ---------- /obrashcheniya ---------- */
export interface AppealsContent {
  reception: { id: string; name: string; role: string; days: string; hours: string }[];
  stats: { id: string; label: string; total: string; resolved: string }[];
}

/* ---------- /biznes ---------- */
export type CorporateCategoryId = "financing" | "payments" | "ved" | "savings" | "services";

export interface CorporateProduct {
  id: string;
  slug: string;
  category: CorporateCategoryId;
  badge: string;
  title: string;
  description: string;
  rateLabel?: string;
  termLabel?: string;
  href: string;
}

export interface CorporateDetail {
  id: string;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  heroMetricLabel: string;
  heroMetricValue: string;
  heroMetricSub: string;
  heroFacts: { id: string; label: string; value: string }[];
  conditions: { id: string; label: string; value: string; note: string }[];
  documents: TextItem[];
  benefits: TextItem[];
  faq: { id: string; q: string; a: string }[];
}

export type BcIcon = "wallet" | "trending" | "truck" | "invoice" | "refresh" | "factory";
type Stat = { id: string; value: string; label: string };
type Link = { label: string; href: string };

export interface BusinessCreditsContent {
  hero: { tag: string; title: string; text: string; primary: Link; secondary: Link; stats: Stat[]; image: string };
  tasks: { id: string; label: string; icon: BcIcon; group: string }[];
  popular: { id: string; title: string; text: string; href: string; image: string }[];
  groups: { id: string; title: string; icon: BcIcon; programs: { id: string; title: string; chips: TextItem[]; href: string }[] }[];
  transport: { title: string; text: string; stats: Stat[]; cta: Link };
  sideCards: { id: string; icon: BcIcon; title: string; text: string; chips: TextItem[]; href: string }[];
  lead: {
    title: string;
    text: string;
    tabs: TextItem[];
    companyPlaceholder: string;
    phonePlaceholder: string;
    phoneLabel: string;
    submit: string;
    consent: string;
  };
  faq: TextItem[];
  appBanner: { title: string; text: string; primary: Link; secondary: Link; image: string };
}

export interface BusinessContent {
  categories: { id: CorporateCategoryId; label: string }[];
  products: CorporateProduct[];
  cards: { id: string; badge: string; title: string; subtitle: string; orderHref: string; detailHref: string }[];
  onlineFeatures: TextItem[];
  tariffPlans: { id: string; name: string; badge: string; description: string; highlights: TextItem[]; href: string }[];
  details: CorporateDetail[];
  credits: BusinessCreditsContent;
}

export type PageSectionContent = {
  business: BusinessContent;
  about: AboutContent;
  investors: InvestorsContent;
  appeals: AppealsContent;
};

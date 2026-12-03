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

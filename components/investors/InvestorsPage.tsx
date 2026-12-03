"use client";

import type { ReactNode } from "react";
import { usePageSection } from "@/components/content/PageSectionData";
import type { InvestorsContent } from "@/types/pages";
import PageShell from "@/components/home/PageShell";
import { PageRoot } from "@/components/home/page/kit";
import type { HomePageConfig } from "@/types/pageConfig";
import InvestorsLayout from "./InvestorsLayout";
import InvestorsOverview from "./InvestorsOverview";
import AffiliatesPage from "./pages/AffiliatesPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import BoardPage from "./pages/BoardPage";
import BuybackPage from "./pages/BuybackPage";
import CapitalPage from "./pages/CapitalPage";
import DividendsPage from "./pages/DividendsPage";
import { CorporateDocsPage, SecuritiesPage } from "./pages/DocSections";
import FactsPage from "./pages/FactsPage";
import HotlinePage from "./pages/HotlinePage";
import MeetingsPage from "./pages/MeetingsPage";
import YearDocsPage from "./pages/YearDocsPage";

/** CMS filter chips → YearDocsPage filters (an empty `filter` shows every document). */
const chips = (list: { id: string; filter: string; label: string }[] = []) =>
  list.map((f) => ({ label: f.label, tag: f.filter.trim() || undefined }));

const CONTENT: Record<string, (c: InvestorsContent) => ReactNode> = {
  "finansovaya-otchetnost": (c) => (
    <YearDocsPage
      title={c.pageTexts.finReports.title}
      lead={c.pageTexts.finReports.lead}
      note={c.pageTexts.finReports.note}
      filters={chips(c.pageTexts.finReports.filters)}
      years={c.finReports}
    />
  ),
  "otchety-emitenta": (c) => (
    <YearDocsPage
      title={c.pageTexts.issuerReports.title}
      lead={c.pageTexts.issuerReports.lead}
      tail={c.pageTexts.issuerReports.tail}
      filters={chips(c.pageTexts.issuerReports.filters)}
      years={c.issuerReports}
    />
  ),
  "struktura-kapitala": () => <CapitalPage />,
  "emissii-cennyh-bumag": (c) => <SecuritiesPage docs={c.shareIssues} t={c.pageTexts.securities} />,
  dividendy: () => <DividendsPage />,
  "vykup-akcij": () => <BuybackPage />,
  "nabljudatelnyj-sovet": () => <BoardPage />,
  "affilirovannye-lica": () => <AffiliatesPage />,
  "korporativnye-dokumenty": (c) => (
    <CorporateDocsPage docs={c.corporateDocs} codeHref="/aktsioneram/corporate-management/code" t={c.pageTexts.corporateDocs} />
  ),
  "comply-or-explain": (c) => (
    <YearDocsPage
      title={c.pageTexts.comply.title}
      lead={c.pageTexts.comply.lead}
      tail={c.pageTexts.comply.tail}
      years={c.comply}
      wide
    />
  ),
  "obshchie-sobraniya": () => <MeetingsPage />,
  "sushchestvennye-fakty": () => <FactsPage />,
  "analiticheskie-obzory": () => <AnalyticsPage />,
  "goryachaya-liniya": () => <HotlinePage />,
};

/** «Акционерам и инвесторам» frame in the main page's design: PageShell (header / footer of «/») + the page root. */
export function InvestorsFrame({ initialConfig, children }: { initialConfig?: HomePageConfig | null; children: ReactNode }) {
  return (
    <PageShell initialConfig={initialConfig} fallback>
      <PageRoot prefix="inv">{children}</PageRoot>
    </PageShell>
  );
}

export function InvestorsHome({ initialConfig }: { initialConfig?: HomePageConfig | null }) {
  return (
    <InvestorsFrame initialConfig={initialConfig}>
      <InvestorsOverview />
    </InvestorsFrame>
  );
}

function InvestorsContentView({ slug }: { slug: string }) {
  const content = usePageSection("investors");
  const render = CONTENT[slug];
  // texts are added to the stored content by dashboard-api on start; until then there is nothing to show
  if (!content.pageTexts) return null;
  return <>{render ? render(content) : null}</>;
}

export default function InvestorsPage({ slug, initialConfig }: { slug: string; initialConfig?: HomePageConfig | null }) {
  return (
    <InvestorsFrame initialConfig={initialConfig}>
      <InvestorsLayout slug={slug}>
        <InvestorsContentView slug={slug} />
      </InvestorsLayout>
    </InvestorsFrame>
  );
}

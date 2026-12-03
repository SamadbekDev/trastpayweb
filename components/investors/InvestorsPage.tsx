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

const CONTENT: Record<string, (c: InvestorsContent) => ReactNode> = {
  "finansovaya-otchetnost": (c) => (
    <YearDocsPage
      title="Финансовая отчётность и аудит"
      lead="Документы на русском языке. Отчётный период и тип документа указаны на каждой карточке."
      note="Годовой отчёт независимых аудиторов и промежуточная отчётность за 6 месяцев — разные типы документов: полугодовая отчётность не является годовым аудитом."
      filters={[
        { label: "Все" },
        { label: "Годовой аудит", tag: "annual" },
        { label: "Промежуточная · 6 месяцев", tag: "interim" },
        { label: "RU" },
        { label: "EN", tag: "en" },
      ]}
      years={c.finReports}
    />
  ),
  "otchety-emitenta": (c) => (
    <YearDocsPage
      title="Отчёты эмитента"
      lead="Годовые и квартальные отчёты эмитента ценных бумаг, PDF."
      tail="Архив за 2020 год и ранее — перенести после сверки CMS. Двойные записи за I квартал 2023–2024 нужно проверить на дубли."
      filters={[
        { label: "Все периоды" },
        { label: "Годовой", tag: "annual" },
        { label: "9 месяцев", tag: "9m" },
        { label: "Полугодие", tag: "half" },
        { label: "I квартал", tag: "q1" },
      ]}
      years={c.issuerReports}
    />
  ),
  "struktura-kapitala": () => <CapitalPage />,
  "emissii-cennyh-bumag": (c) => <SecuritiesPage docs={c.shareIssues} />,
  dividendy: () => <DividendsPage />,
  "vykup-akcij": () => <BuybackPage />,
  "nabljudatelnyj-sovet": () => <BoardPage />,
  "affilirovannye-lica": () => <AffiliatesPage />,
  "korporativnye-dokumenty": (c) => (
    <CorporateDocsPage docs={c.corporateDocs} codeHref="/aktsioneram/corporate-management/code" />
  ),
  "comply-or-explain": (c) => (
    <YearDocsPage
      title="Результаты оценки по годам"
      lead="Для каждого года — результат Comply or Explain и заключение по оценке системы корпоративного управления."
      tail="Документы за 2019 год и ранее — в архиве страницы, перенос после сверки."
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

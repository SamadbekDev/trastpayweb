"use client";

import type { ReactNode } from "react";
import {
  COMPLY,
  CORPORATE_DOCS,
  FIN_REPORTS,
  ISSUER_REPORTS,
  SHARE_ISSUES,
} from "@/data/investorsContent";
import InvestorsLayout from "./InvestorsLayout";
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

const CONTENT: Record<string, () => ReactNode> = {
  "finansovaya-otchetnost": () => (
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
      years={FIN_REPORTS}
    />
  ),
  "otchety-emitenta": () => (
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
      years={ISSUER_REPORTS}
    />
  ),
  "struktura-kapitala": () => <CapitalPage />,
  "emissii-cennyh-bumag": () => <SecuritiesPage docs={SHARE_ISSUES} />,
  dividendy: () => <DividendsPage />,
  "vykup-akcij": () => <BuybackPage />,
  "nabljudatelnyj-sovet": () => <BoardPage />,
  "affilirovannye-lica": () => <AffiliatesPage />,
  "korporativnye-dokumenty": () => (
    <CorporateDocsPage docs={CORPORATE_DOCS} codeHref="/aktsioneram/corporate-management/code" />
  ),
  "comply-or-explain": () => (
    <YearDocsPage
      title="Результаты оценки по годам"
      lead="Для каждого года — результат Comply or Explain и заключение по оценке системы корпоративного управления."
      tail="Документы за 2019 год и ранее — в архиве страницы, перенос после сверки."
      years={COMPLY}
      wide
    />
  ),
  "obshchie-sobraniya": () => <MeetingsPage />,
  "sushchestvennye-fakty": () => <FactsPage />,
  "analiticheskie-obzory": () => <AnalyticsPage />,
  "goryachaya-liniya": () => <HotlinePage />,
};

export default function InvestorsPage({ slug }: { slug: string }) {
  const render = CONTENT[slug];
  return <InvestorsLayout slug={slug}>{render ? render() : null}</InvestorsLayout>;
}

import type { ReactNode } from "react";
import { CHARTER_DOCS, LEGAL_DOCS } from "@/data/aboutBankContent";
import AboutBankLayout from "./AboutBankLayout";
import AnticorruptionPage from "./pages/AnticorruptionPage";
import AuditPage from "./pages/AuditPage";
import AwardsPage from "./pages/AwardsPage";
import RatingsPage from "./pages/RatingsPage";
import BoardPage from "./pages/BoardPage";
import BusinessPlanPage from "./pages/BusinessPlanPage";
import CommitteesPage from "./pages/CommitteesPage";
import DocsPage from "./pages/DocsPage";
import EmptyPage from "./pages/EmptyPage";
import LicensePage from "./pages/LicensePage";
import HistoryPage from "./pages/HistoryPage";
import MissionPage from "./pages/MissionPage";
import OfficesPage from "./pages/OfficesPage";
import QualityPage from "./pages/QualityPage";
import RequisitesPage from "./pages/RequisitesPage";
import StrategyPage from "./pages/StrategyPage";
import StructurePage from "./pages/StructurePage";
import SubsidiariesPage from "./pages/SubsidiariesPage";
import TextPage from "./pages/TextPage";
import VacanciesPage from "./pages/VacanciesPage";

const pdf = (d: { title: string; meta: string; href?: string }) => ({ ...d, meta: `PDF, ${d.meta}` });

const BODIES: Record<string, () => ReactNode> = {
  missiya: () => <MissionPage />,
  istoriya: () => <HistoryPage />,
  strategiya: () => <StrategyPage />,
  "biznes-plan": () => <BusinessPlanPage />,
  "politika-kachestva": () => <QualityPage />,
  pravlenie: () => <BoardPage />,
  struktura: () => <StructurePage />,
  komitety: () => <CommitteesPage />,
  "vnutrenniy-audit": () => <AuditPage />,
  reytingi: () => <RatingsPage />,
  nagrady: () => <AwardsPage />,
  revizor: () => <EmptyPage>На текущем сайте страница «Ревизор Банка» не содержит данных.</EmptyPage>,
  dochernie: () => <SubsidiariesPage />,
  ustav: () => <DocsPage items={[...CHARTER_DOCS].reverse().map(pdf)} lastMinHeight={100} />,
  litsenzii: () => <LicensePage />,
  "pravoustanavlivayushchie-dokumenty": () => <DocsPage compact items={LEGAL_DOCS.map(pdf)} />,
  antikorruptsiya: () => <AnticorruptionPage />,
  "gendernaya-politika": () => (
    <EmptyPage>На текущем сайте вместо текста политики стоит заглушка «Текст….».</EmptyPage>
  ),
  "kadrovaya-politika": () => (
    <TextPage
      paragraphs={[
        "Банк рассматривает развитие кадрового потенциала как основное условие выполнения стратегических задач. Освоение новых продуктов и технологий, расширение полномочий специалистов и руководителей среднего звена требуют новых целей и приоритетов в управлении персоналом.",
        "В основе кадровой политики — взаимосвязь высоких результатов банка с эффективной командой профессионалов. Банк развивает профессиональные, деловые и личностные качества работников, предлагает новые источники мотивации, приветствует новаторские подходы, внедряет обратную связь и поддерживает современную корпоративную культуру.",
        "Кадровая политика опирается на прозрачную систему корпоративного управления, отвечающую международным стандартам, и обеспечивает гибкость банка — способность быстро адаптироваться к изменениям и внедрять инновации.",
      ]}
    />
  ),
  vakansii: () => <VacanciesPage />,
  rekvizity: () => <RequisitesPage />,
  filialy: () => <OfficesPage />,
};

export function hasAboutBankBody(slug: string) {
  return slug in BODIES;
}

/** One «О банке» page of the new design (Figma «Разделы о банке»): hero, body, sidebar and pager. */
export default function AboutBankPage({ slug }: { slug: string }) {
  const body = BODIES[slug];
  if (!body) return null;
  return <AboutBankLayout slug={slug}>{body()}</AboutBankLayout>;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getHomePageConfig } from "@/api/pageService";
import PageShell from "@/components/home/PageShell";
import { PageRoot } from "@/components/home/page/kit";
import type { HomePageConfig } from "@/types/pageConfig";
import AutoPage from "@/components/business-credits/pages/AutoPage";
import FactoringPage from "@/components/business-credits/pages/FactoringPage";
import InvestmentPage from "@/components/business-credits/pages/InvestmentPage";
import RefinancePage from "@/components/business-credits/pages/RefinancePage";
import TourismPage from "@/components/business-credits/pages/TourismPage";
import UnderwriterPage from "@/components/business-credits/pages/UnderwriterPage";

/** Product pages of «Кредиты для бизнеса»: slug → page of its type (Figma «Тип 1…6»). */
const PAGES: Record<string, { title: string; description: string; Page: () => Promise<ReactNode> }> = {
  underwriter: {
    title: "Андеррайтер — оборотный кредит для бизнеса",
    description: "Возобновляемая кредитная линия до 10 млрд сум на срок до 36 месяцев для юридических лиц и ИП.",
    Page: UnderwriterPage,
  },
  investicionnyj: {
    title: "Инвестиционный кредит на развитие бизнеса",
    description: "Проектное финансирование: до 70% стоимости проекта на срок до 60 месяцев для юридических лиц.",
    Page: InvestmentPage,
  },
  turizm: {
    title: "Кредит для туризма с компенсацией процентов",
    description: "Отраслевая программа для предпринимателей в сфере туризма: до 60 месяцев, компенсация «2+3».",
    Page: TourismPage,
  },
  avtokredit: {
    title: "Автокредит для бизнеса — Prestij Avto и Avto Start",
    description: "Новые легковые и грузовые автомобили и автобусы у официальных дилеров, ставка от 22%.",
    Page: AutoPage,
  },
  faktoring: {
    title: "Факторинг — деньги за поставку без ожидания оплаты",
    description: "Банк выкупит дебиторскую задолженность по отгруженному товару: дисконт от 2%, без залога.",
    Page: FactoringPage,
  },
  refinans: {
    title: "Рефинансирование кредита для бизнеса — Refinans",
    description: "Перенесите кредит другого банка в Трастбанк: до 10 млрд сум, ставка от 20%.",
    Page: RefinancePage,
  },
};

type Params = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES[slug];
  return page ? { title: page.title, description: page.description, alternates: { canonical: `/biznes/kredity/${slug}` } } : {};
}

/** One program of «Кредиты для бизнеса» in the main page's frame and hero (components/home). */
export default async function BusinessCreditPage({ params }: Params) {
  const { slug } = await params;
  const entry = PAGES[slug];
  if (!entry) notFound();
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const { Page } = entry;
  return (
    <PageShell initialConfig={initialConfig} fallback>
      <PageRoot prefix="bc">
        <Page />
      </PageRoot>
    </PageShell>
  );
}

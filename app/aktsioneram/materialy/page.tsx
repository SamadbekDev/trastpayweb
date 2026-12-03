import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import InvestorsMaterialsPage from "@/components/home/pages/InvestorsMaterialsPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Архив материалов — Акционерам и инвесторам",
  description:
    "Корпоративное управление, структура акционерного капитала, финансовая отчётность и собрания акционеров ЧАБ «Трастбанк».",
  alternates: { canonical: "/aktsioneram/materialy" },
};

/** The old overview of «Акционерам» (migrated materials) in the main page's design. */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <InvestorsMaterialsPage initialConfig={initialConfig} />;
}

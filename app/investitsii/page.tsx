import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import InvestmentsPage from "@/components/home/pages/InvestmentsPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Инвестиционные предложения и линия ITFC",
  description:
    "Проекты с использованием международных кредитных линий и инструментов торгового финансирования ЧАБ «Трастбанк»: линия ITFC.",
  alternates: { canonical: "/investitsii" },
};

/** «Инвестиции» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <InvestmentsPage initialConfig={initialConfig} />;
}

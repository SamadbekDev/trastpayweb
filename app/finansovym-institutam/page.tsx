import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import FinancialInstitutionsPage from "@/components/home/pages/FinancialInstitutionsPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Финансовым институтам",
  description:
    "Межбанковское и международное сотрудничество ЧАБ «Трастбанк»: банки-корреспонденты, межбанковский рынок, документарные аккредитивы.",
  alternates: { canonical: "/finansovym-institutam" },
};

/** «Финансовым институтам» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <FinancialInstitutionsPage initialConfig={initialConfig} />;
}

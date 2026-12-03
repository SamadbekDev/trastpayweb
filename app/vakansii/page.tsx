import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import VacanciesPage from "@/components/home/pages/VacanciesPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Вакансии",
  description:
    "Вакансии и кадровая политика ЧАБ «Трастбанк»: критерии отбора, анкета банка и отправка резюме.",
  alternates: { canonical: "/vakansii" },
};

/** «Вакансии» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <VacanciesPage initialConfig={initialConfig} />;
}

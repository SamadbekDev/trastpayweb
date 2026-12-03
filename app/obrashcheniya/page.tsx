import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import AppealsPage from "@/components/home/pages/AppealsPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Обращения граждан",
  description:
    "Рассмотрение обращений и уголок потребителя ЧАБ «Трастбанк»: график приёма руководством, проверка статуса обращения и статистика.",
  alternates: { canonical: "/obrashcheniya" },
};

/** «Обращения граждан» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <AppealsPage initialConfig={initialConfig} />;
}

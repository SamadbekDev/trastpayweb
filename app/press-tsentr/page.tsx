import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import PressCenterPage from "@/components/home/pages/PressCenterPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Пресс-центр",
  description:
    "Официальные новости ЧАБ «Трастбанк», рейтинги, конкурсы, продажа недвижимости и ответы на частые вопросы клиентов.",
  alternates: { canonical: "/press-tsentr" },
};

/** «Пресс-центр» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <PressCenterPage initialConfig={initialConfig} />;
}

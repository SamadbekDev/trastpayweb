import type { Metadata } from "next";
import { getCreditsPage, getHomePageConfig } from "@/api/pageService";
import CreditsPage from "@/components/home/pages/CreditsPage";
import type { CreditsPageConfig } from "@/types/credits";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Кредиты",
  description: "Автокредиты, ипотека, микрозаймы и потребительские кредиты ЧАБ «Трастбанк» — ставки, суммы, сроки и онлайн-заявка.",
  alternates: { canonical: "/kredity" },
};

export default async function Page() {
  const [homeRes, creditsRes] = await Promise.allSettled([getHomePageConfig(), getCreditsPage()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialCredits: CreditsPageConfig | null = creditsRes.status === "fulfilled" ? creditsRes.value : null;
  return <CreditsPage initialConfig={initialConfig} initialCredits={initialCredits} />;
}

import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import CreditScoringPage from "@/components/home/pages/CreditScoringPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Скоринг кредитоспособности",
  description:
    "Предварительная оценка возможности получения кредита в ЧАБ «Трастбанк» перед подачей онлайн-заявки.",
  alternates: { canonical: "/kredity/scoring" },
};

/** «Скоринг» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <CreditScoringPage initialConfig={initialConfig} />;
}

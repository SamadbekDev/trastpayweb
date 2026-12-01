import type { Metadata } from "next";
import SoonPage from "@/components/home-variants/soon/SoonPage";
import { getHomePageConfig } from "@/api/pageService";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Для семьи",
  description:
    "Семейные банковские продукты и предложения ЧАБ «Трастбанк» — раздел готовится к запуску.",
  alternates: { canonical: "/dlya-semi" },
};

export default async function FamilyPage() {
  let initialConfig: HomePageConfig | null = null;
  try {
    initialConfig = await getHomePageConfig();
  } catch {
    // Graceful fallback
  }

  return <SoonPage variant="family" initialConfig={initialConfig} />;
}

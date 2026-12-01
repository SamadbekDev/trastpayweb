import type { Metadata } from "next";
import SoonPage from "@/components/home-variants/soon/SoonPage";
import { getHomePageConfig } from "@/api/pageService";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Премиум",
  description:
    "Премиальное банковское обслуживание и привилегии ЧАБ «Трастбанк» — раздел готовится к запуску.",
  alternates: { canonical: "/premium" },
};

export default async function PremiumPage() {
  let initialConfig: HomePageConfig | null = null;
  try {
    initialConfig = await getHomePageConfig();
  } catch {
    // Graceful fallback
  }

  return <SoonPage variant="premium" initialConfig={initialConfig} />;
}

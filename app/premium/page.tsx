import type { Metadata } from "next";
import SiteShell from "@/components/shell/SiteShell";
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

  return <SiteShell initialSection="premium" initialConfig={initialConfig} />;
}

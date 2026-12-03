import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import PageShell from "@/components/home/PageShell";
import { PageRoot } from "@/components/home/page/kit";
import BusinessCreditsCatalog from "@/components/business-credits/BusinessCreditsCatalog";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Кредиты и финансирование для бизнеса — ЧАБ «Трастбанк»",
  description:
    "Оборотные средства, инвестиции, транспорт, отраслевые программы и факторинг для юридических лиц и ИП.",
  alternates: { canonical: "/biznes/kredity" },
};

/** «Кредиты для бизнеса» in the main page's frame and hero (components/home). */
export default async function BusinessCreditsPage() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return (
    <PageShell initialConfig={initialConfig} fallback>
      <PageRoot prefix="bc">
        <BusinessCreditsCatalog />
      </PageRoot>
    </PageShell>
  );
}

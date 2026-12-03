import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import BrandCreditPage from "@/components/credits/BrandCreditPage";
import { loadBrandCredit, type BrandCredit } from "@/components/credits/brandCredit";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Автокредит на HAVAL",
  description: "Автокредит на автомобили HAVAL в ЧАБ «Трастбанк» — условия, ставки, дилеры и онлайн-заявка.",
  alternates: { canonical: "/kredity/haval" },
};

export default async function Page() {
  const [homeRes, creditRes] = await Promise.allSettled([getHomePageConfig(), loadBrandCredit("haval")]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialCredit: BrandCredit | null = creditRes.status === "fulfilled" ? creditRes.value : null;
  return <BrandCreditPage brand="haval" initialConfig={initialConfig} initialCredit={initialCredit} />;
}

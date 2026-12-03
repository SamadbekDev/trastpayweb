import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import BrandCreditPage from "@/components/credits/BrandCreditPage";
import { loadBrandCredit, type BrandCredit } from "@/components/credits/brandCredit";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Автокредит на Chevrolet",
  description: "Автокредит на автомобили Chevrolet в ЧАБ «Трастбанк» — условия, ставки, дилеры и онлайн-заявка.",
  alternates: { canonical: "/kredity/chevrolet" },
};

export default async function Page() {
  const [homeRes, creditRes] = await Promise.allSettled([getHomePageConfig(), loadBrandCredit("chevrolet")]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialCredit: BrandCredit | null = creditRes.status === "fulfilled" ? creditRes.value : null;
  return <BrandCreditPage brand="chevrolet" initialConfig={initialConfig} initialCredit={initialCredit} />;
}

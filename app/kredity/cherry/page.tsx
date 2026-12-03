import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import BrandCreditPage from "@/components/credits/BrandCreditPage";
import { loadBrandCredit, type BrandCredit } from "@/components/credits/brandCredit";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Автокредит на Cherry",
  description: "Автокредит на автомобили Cherry в ЧАБ «Трастбанк» — условия, ставки, дилеры и онлайн-заявка.",
  alternates: { canonical: "/kredity/cherry" },
};

export default async function Page() {
  const [homeRes, creditRes] = await Promise.allSettled([getHomePageConfig(), loadBrandCredit("cherry")]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialCredit: BrandCredit | null = creditRes.status === "fulfilled" ? creditRes.value : null;
  return <BrandCreditPage brand="cherry" initialConfig={initialConfig} initialCredit={initialCredit} />;
}

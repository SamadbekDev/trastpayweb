import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import CurrencyPage from "@/components/home/pages/CurrencyPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Курсы валют",
  description:
    "Курсы валют ЧАБ «Трастбанк»: покупка, продажа и курс ЦБ РУз, конвертер валют и валютно-обменные операции.",
  alternates: { canonical: "/valyuta" },
};

/** «Курсы валют» in the main page's design; the live rates come from the CMS config of «/». */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <CurrencyPage initialConfig={initialConfig} />;
}

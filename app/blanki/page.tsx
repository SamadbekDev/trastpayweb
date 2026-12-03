import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import BlanksPage from "@/components/home/pages/BlanksPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Образцы бланков и типовых договоров",
  description: "Типовые формы заявлений и договоров ЧАБ «Трастбанк» для корпоративных и частных клиентов.",
  alternates: { canonical: "/blanki" },
};

/** «Образцы бланков» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <BlanksPage initialConfig={initialConfig} />;
}

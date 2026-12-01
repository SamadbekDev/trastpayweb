import type { Metadata } from "next";
import TarifyPage from "@/components/home-variants/tarify/TarifyPage";
import { getHomePageConfig, getTariffsPage } from "@/api/pageService";
import type { HomePageConfig } from "@/types/pageConfig";
import type { TariffsPageConfig } from "@/types/tariffs";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Тарифы",
  description:
    "Тарифы на банковские услуги ЧАБ «Трастбанк» для физических и юридических лиц.",
  alternates: { canonical: "/tarify" },
};

/** «Тарифы» in the main page's design (components/home-variants/tarify). */
export default async function TariffsPage() {
  const [homeRes, tariffsRes] = await Promise.allSettled([
    getHomePageConfig(),
    getTariffsPage(),
  ]);

  const initialConfig: HomePageConfig | null =
    homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialTariffs: TariffsPageConfig | null =
    tariffsRes.status === "fulfilled" ? tariffsRes.value : null;

  return <TarifyPage initialConfig={initialConfig} initialTariffs={initialTariffs} />;
}

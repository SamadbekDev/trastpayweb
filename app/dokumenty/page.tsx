import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import DocumentsPage from "@/components/home/pages/DocumentsPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Нормативные документы и открытые данные",
  description:
    "Правовая база банковской деятельности в Республике Узбекистан, внутренние документы ЧАБ «Трастбанк» и наборы открытых данных.",
  alternates: { canonical: "/dokumenty" },
};

/** «Документы» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <DocumentsPage initialConfig={initialConfig} />;
}

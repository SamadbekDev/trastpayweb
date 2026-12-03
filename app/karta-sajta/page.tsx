import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import SitemapPage from "@/components/home/pages/SitemapPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Карта сайта",
  description:
    "Полная структура разделов сайта ЧАБ «Трастбанк» для частных клиентов, бизнеса, акционеров и финансовых институтов.",
  alternates: { canonical: "/karta-sajta" },
};

/** «Карта сайта» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <SitemapPage initialConfig={initialConfig} />;
}

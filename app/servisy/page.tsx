import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import ServicesPage from "@/components/home/pages/ServicesPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Сервисы",
  description:
    "Дистанционное обслуживание и сервисы ЧАБ «Трастбанк»: управление счетами, вклады онлайн, коммунальные платежи и депозитарные ячейки.",
  alternates: { canonical: "/servisy" },
};

/** «Сервисы» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <ServicesPage initialConfig={initialConfig} />;
}

import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import BusinessPage from "@/components/home/pages/BusinessPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Корпоративным клиентам",
  description:
    "Кредиты, РКО, лизинг, гарантии, ВЭД, корпоративные карты и приложение Trust Bank Business для бизнеса — ЧАБ «Трастбанк».",
  alternates: { canonical: "/biznes" },
};

/** «Бизнесу» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <BusinessPage initialConfig={initialConfig} />;
}

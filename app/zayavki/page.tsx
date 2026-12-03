import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import ApplicationsPage from "@/components/home/pages/ApplicationsPage";
import { toApplicationTab } from "@/components/home/pages/applicationTabs";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Оформить заявку онлайн",
  description:
    "Онлайн-заявки ЧАБ «Трастбанк»: заказ карты, заявка на кредит, услуги для бизнеса и обращения граждан.",
  alternates: { canonical: "/zayavki" },
};

/** «Заявки» in the main page's design; `?tab=card|credit|business|appeal` opens that form. */
export default async function Page({ searchParams }: { searchParams: Promise<{ tab?: string | string[] }> }) {
  const [homeRes, paramsRes] = await Promise.allSettled([getHomePageConfig(), searchParams]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialTab = toApplicationTab(paramsRes.status === "fulfilled" ? paramsRes.value.tab : undefined);
  // a new `?tab=` (header / footer links while on the page) starts the matching form
  return <ApplicationsPage key={initialTab} initialConfig={initialConfig} initialTab={initialTab} />;
}

import type { Metadata } from "next";
import { getHomePageConfig } from "@/api/pageService";
import ContactsPage from "@/components/home/pages/ContactsPage";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Контакты и реквизиты",
  description: "Головной офис ЧАБ «Трастбанк», единый колл-центр, телефон доверия, банковские реквизиты и адреса офисов.",
  alternates: { canonical: "/kontakty" },
};

/** «Контакты» in the main page's design (components/home/pages). */
export default async function Page() {
  const [homeRes] = await Promise.allSettled([getHomePageConfig()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  return <ContactsPage initialConfig={initialConfig} />;
}

import type { Metadata } from "next";
import { getHomePageConfig, getOfficesPage } from "@/api/pageService";
import BranchesPage from "@/components/home/pages/BranchesPage";
import type { OfficesPageConfig } from "@/types/deposits";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Офисы и банкоматы",
  description: "Офисы банковских услуг, филиалы и банкоматы ЧАБ «Трастбанк» на карте — адреса и режим работы.",
  alternates: { canonical: "/filialy" },
};

export default async function Page() {
  const [homeRes, officesRes] = await Promise.allSettled([getHomePageConfig(), getOfficesPage()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialOffices: OfficesPageConfig | null = officesRes.status === "fulfilled" ? officesRes.value : null;
  return <BranchesPage initialConfig={initialConfig} initialOffices={initialOffices} />;
}

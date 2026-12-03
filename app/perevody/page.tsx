import type { Metadata } from "next";
import { getHomePageConfig, getTransfersPage } from "@/api/pageService";
import TransfersPage from "@/components/home/pages/TransfersPage";
import type { HomePageConfig } from "@/types/pageConfig";
import type { TransfersPageConfig } from "@/types/transfers";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Денежные переводы",
  description: "Международные денежные переводы в ЧАБ «Трастбанк» — системы переводов, тарифы, условия получения и отправки.",
  alternates: { canonical: "/perevody" },
};

export default async function Page() {
  const [homeRes, transfersRes] = await Promise.allSettled([getHomePageConfig(), getTransfersPage()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialTransfers: TransfersPageConfig | null = transfersRes.status === "fulfilled" ? transfersRes.value : null;
  return <TransfersPage initialConfig={initialConfig} initialTransfers={initialTransfers} />;
}

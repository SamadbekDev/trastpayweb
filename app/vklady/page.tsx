import type { Metadata } from "next";
import { getDepositsPage, getHomePageConfig } from "@/api/pageService";
import DepositsPage from "@/components/home/pages/DepositsPage";
import type { DepositsPageConfig } from "@/types/deposits";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Вклады",
  description: "Сумовые и валютные вклады ЧАБ «Трастбанк» — ставки, сроки, условия пополнения и онлайн-открытие.",
  alternates: { canonical: "/vklady" },
};

export default async function Page() {
  const [homeRes, depositsRes] = await Promise.allSettled([getHomePageConfig(), getDepositsPage()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialDeposits: DepositsPageConfig | null = depositsRes.status === "fulfilled" ? depositsRes.value : null;
  return <DepositsPage initialConfig={initialConfig} initialDeposits={initialDeposits} />;
}

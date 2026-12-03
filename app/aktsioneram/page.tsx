import type { Metadata } from "next";
import { InvestorsHome } from "@/components/investors/InvestorsPage";
import { loadHomeConfig } from "@/components/content/legacyRoute";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Акционерам и инвесторам",
  description:
    "Отчётность, структура капитала, дивиденды, собрания акционеров и раскрытие информации ЧАБ «Трастбанк» (TRSB) — с указанием периода и даты публикации.",
  alternates: { canonical: "/aktsioneram" },
};

export default async function InvestorsPage() {
  const initialConfig = await loadHomeConfig();
  return <InvestorsHome initialConfig={initialConfig} />;
}

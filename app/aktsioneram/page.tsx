import type { Metadata } from "next";
import InvestorsOverview from "@/components/investors/InvestorsOverview";

export const metadata: Metadata = {
  title: "Акционерам и инвесторам",
  description:
    "Отчётность, структура капитала, дивиденды, собрания акционеров и раскрытие информации ЧАБ «Трастбанк» (TRSB) — с указанием периода и даты публикации.",
};

export default function InvestorsPage() {
  return <InvestorsOverview />;
}

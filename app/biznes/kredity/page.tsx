import type { Metadata } from "next";
import StaticPageShell from "@/components/layout/StaticPageShell";
import BusinessCreditsCatalog from "@/components/business-credits/BusinessCreditsCatalog";

export const metadata: Metadata = {
  title: "Кредиты и финансирование для бизнеса — ЧАБ «Трастбанк»",
  description:
    "Оборотные средства, инвестиции, транспорт, отраслевые программы и факторинг для юридических лиц и ИП.",
};

export default function BusinessCreditsPage() {
  return (
    <StaticPageShell>
      <BusinessCreditsCatalog />
    </StaticPageShell>
  );
}

import type { Metadata } from "next";
import { AboutBankHome } from "@/components/about-bank/AboutBankRoute";
import { loadHomeConfig } from "@/components/content/legacyRoute";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "О банке",
  description: "ЧАБ «Трастбанк» — миссия, история, руководство, рейтинги, документы и реквизиты банка.",
  alternates: { canonical: "/o-banke" },
};

export default async function AboutBankPage() {
  const initialConfig = await loadHomeConfig();
  return <AboutBankHome initialConfig={initialConfig} />;
}

import type { Metadata } from "next";
import { getCardsPage, getHomePageConfig } from "@/api/pageService";
import CardsPage from "@/components/home/pages/CardsPage";
import type { CardsPageConfig } from "@/types/cards";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Карты",
  description: "Дебетовые карты UzCard, Humo и Visa ЧАБ «Трастбанк» — условия, кэшбэк, онлайн-оформление.",
  alternates: { canonical: "/karty" },
};

export default async function Page() {
  const [homeRes, cardsRes] = await Promise.allSettled([getHomePageConfig(), getCardsPage()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialCards: CardsPageConfig | null = cardsRes.status === "fulfilled" ? cardsRes.value : null;
  return <CardsPage initialConfig={initialConfig} initialCards={initialCards} />;
}

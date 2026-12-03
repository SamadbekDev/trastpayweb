import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCardById, getHomePageConfig } from "@/api/pageService";
import { CardDetailPage } from "@/components/home/pages/ProductDetailPage";
import type { CardDetailPageConfig } from "@/types/cards";
import type { HomePageConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";

/** Always render on demand — CI build has no dashboard-api. */
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

const is404 = (r: PromiseSettledResult<unknown>) => r.status === "rejected" && (r.reason as { status?: number })?.status === 404;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const [res] = await Promise.allSettled([getCardById(id)]);
  const canonical = `/karty/${id}`;
  if (res.status !== "fulfilled") return { title: "Карты", alternates: { canonical } };
  const p = res.value.product;
  return {
    title: `${getLocalizedText(res.value.heroTitle, "ru") || getLocalizedText(p.title, "ru")} — Карты`,
    description: getLocalizedText(res.value.heroSubtitle, "ru") || getLocalizedText(p.description, "ru"),
    alternates: { canonical },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const [homeRes, cardRes] = await Promise.allSettled([getHomePageConfig(), getCardById(id)]);
  if (is404(cardRes)) notFound();
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialCard: CardDetailPageConfig | null = cardRes.status === "fulfilled" ? cardRes.value : null;
  return <CardDetailPage key={id} id={id} initialConfig={initialConfig} initialCard={initialCard} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getHomePageConfig } from "@/api/pageService";
import NewsArticlePage from "@/components/home/pages/NewsArticlePage";
import type { HomePageConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { NEWS_BASE } from "@/utils/news";

/** Always render on demand — the news live in the CMS (dashboard-api). */
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

async function load(): Promise<HomePageConfig | null> {
  try {
    return await getHomePageConfig();
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const canonical = `${NEWS_BASE}/${id}`;
  const item = (await load())?.news?.items?.find((n) => n.id === id);
  if (!item) return { title: "Пресс-центр", alternates: { canonical } };
  return {
    title: `${getLocalizedText(item.title, "ru")} — Пресс-центр`,
    description: getLocalizedText(item.summary, "ru") || undefined,
    alternates: { canonical },
  };
}

/** A news item of the CMS (dashboard → «Новости»). Unknown id → 404; CMS down → the client retries. */
export default async function Page({ params }: Props) {
  const { id } = await params;
  const config = await load();
  if (config && !config.news?.items?.some((n) => n.id === id)) notFound();
  return <NewsArticlePage key={id} id={id} initialConfig={config} />;
}

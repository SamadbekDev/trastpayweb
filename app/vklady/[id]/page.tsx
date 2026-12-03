import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDepositById, getHomePageConfig } from "@/api/pageService";
import { DepositDetailPage } from "@/components/home/pages/ProductDetailPage";
import type { DepositDetailPageConfig } from "@/types/deposits";
import type { HomePageConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";

/** Always render on demand — CI build has no dashboard-api. */
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

const is404 = (r: PromiseSettledResult<unknown>) => r.status === "rejected" && (r.reason as { status?: number })?.status === 404;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const [res] = await Promise.allSettled([getDepositById(id)]);
  const canonical = `/vklady/${id}`;
  if (res.status !== "fulfilled") return { title: "Вклады", alternates: { canonical } };
  const p = res.value.product;
  return {
    title: `${getLocalizedText(res.value.heroTitle, "ru") || getLocalizedText(p.title, "ru")} — Вклады`,
    description: getLocalizedText(res.value.heroSubtitle, "ru") || getLocalizedText(p.description, "ru"),
    alternates: { canonical },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const [homeRes, depositRes] = await Promise.allSettled([getHomePageConfig(), getDepositById(id)]);
  if (is404(depositRes)) notFound();
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialDeposit: DepositDetailPageConfig | null = depositRes.status === "fulfilled" ? depositRes.value : null;
  return <DepositDetailPage key={id} id={id} initialConfig={initialConfig} initialDeposit={initialDeposit} />;
}

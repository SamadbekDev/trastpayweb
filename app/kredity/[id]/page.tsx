import type { Metadata } from "next";
import { getCreditById, getCreditsPage, getHomePageConfig } from "@/api/pageService";
import CreditDetailPage from "@/components/home/pages/CreditDetailPage";
import type { CreditDetailConfig, CreditsPageConfig } from "@/types/credits";
import type { HomePageConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const [res] = await Promise.allSettled([getCreditById(id)]);
  const canonical = `/kredity/${id}`;
  const product = res.status === "fulfilled" ? res.value.product : undefined;
  if (!product) return { title: "Кредиты", alternates: { canonical } };
  return {
    title: `${getLocalizedText(product.title, "ru")} — Кредиты`,
    description: getLocalizedText(product.description, "ru"),
    alternates: { canonical },
  };
}

/** A missing credit renders «not in the catalog» (as before), other failures retry on the client. */
export default async function Page({ params }: Props) {
  const { id } = await params;
  const [homeRes, detailRes, catalogRes] = await Promise.allSettled([getHomePageConfig(), getCreditById(id), getCreditsPage()]);
  const initialConfig: HomePageConfig | null = homeRes.status === "fulfilled" ? homeRes.value : null;
  const initialDetail: CreditDetailConfig | null = detailRes.status === "fulfilled" ? detailRes.value : null;
  const initialCatalog: CreditsPageConfig | null = catalogRes.status === "fulfilled" ? catalogRes.value : null;
  return <CreditDetailPage key={id} id={id} initialConfig={initialConfig} initialDetail={initialDetail} initialCatalog={initialCatalog} />;
}

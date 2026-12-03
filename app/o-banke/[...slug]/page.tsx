import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutDetail, AboutSubpage, resolveAboutDetail } from "@/components/about/AboutViews";
import { AboutFrame } from "@/components/about-bank/AboutBankRoute";
import { loadHomeConfig } from "@/components/content/legacyRoute";
import { findAboutPage } from "@/data/aboutSection";

type Params = { params: Promise<{ slug: string[] }> };

export const dynamic = "force-dynamic";

/**
 * The 22 single-segment pages are static routes (app/o-banke/<slug>), so this catch-all mainly serves the migrated
 * third-level pages of «О банке».
 */
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const canonical = `/o-banke/${slug.join("/")}`;
  if (slug.length === 1) {
    const found = findAboutPage(slug[0]);
    return found ? { title: `${found.page.title} — О банке`, description: found.page.description, alternates: { canonical } } : {};
  }
  const detail = resolveAboutDetail(slug);
  return detail
    ? { title: `${detail.page.title} — О банке`, description: `${detail.page.title} — ЧАБ «Трастбанк».`, alternates: { canonical } }
    : {};
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const single = slug.length === 1;
  if (single ? !findAboutPage(slug[0]) : !resolveAboutDetail(slug)) notFound();
  const initialConfig = await loadHomeConfig();
  return (
    <AboutFrame initialConfig={initialConfig}>
      {single ? <AboutSubpage slug={slug[0]} /> : <AboutDetail slug={slug} />}
    </AboutFrame>
  );
}

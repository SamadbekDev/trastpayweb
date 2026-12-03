import type { ReactNode } from "react";
import type { Metadata } from "next";
import ByLang from "@/components/i18n/ByLang";
import PageShell from "@/components/home/PageShell";
import { PageRoot } from "@/components/home/page/kit";
import { AboutOverview, AboutSubpage } from "@/components/about/AboutViews";
import { findAboutPage } from "@/data/aboutSection";
import { abGroup, abPage } from "@/data/aboutBank";
import type { HomePageConfig } from "@/types/pageConfig";
import AboutBankOverview from "./AboutBankOverview";
import AboutBankPage from "./AboutBankPage";

/** «О банке» frame in the main page's design: PageShell (header / footer of «/») + the page root. */
export function AboutFrame({ initialConfig, children }: { initialConfig?: HomePageConfig | null; children: ReactNode }) {
  return (
    <PageShell initialConfig={initialConfig} fallback>
      <PageRoot prefix="ab">{children}</PageRoot>
    </PageShell>
  );
}

/**
 * The Figma design is Russian only: ru shows the new pages, uz / en keep the older translated pages
 * (components/about/AboutViews) — both in the main page's design.
 */
function Localized({ ru, legacy }: { ru: ReactNode; legacy: ReactNode }) {
  return <ByLang ru={ru} uz={legacy} en={legacy} />;
}

export function AboutBankRoute({ slug, initialConfig }: { slug: string; initialConfig?: HomePageConfig | null }) {
  const ru = <AboutBankPage slug={slug} config={initialConfig} />;
  return (
    <AboutFrame initialConfig={initialConfig}>
      <Localized ru={ru} legacy={findAboutPage(slug) ? <AboutSubpage slug={slug} /> : ru} />
    </AboutFrame>
  );
}

export function AboutBankHome({ initialConfig }: { initialConfig?: HomePageConfig | null }) {
  return (
    <AboutFrame initialConfig={initialConfig}>
      <Localized ru={<AboutBankOverview />} legacy={<AboutOverview />} />
    </AboutFrame>
  );
}

/** `metadata` for the static routes `app/o-banke/<slug>/page.tsx`. */
export function aboutBankMetadata(slug: string): Metadata {
  const page = abPage(slug);
  if (!page) return {};
  return {
    title: `${page.title} — О банке`,
    description: `${page.subtitle} ${abGroup(page.group).title} — О банке, ЧАБ «Трастбанк».`,
    alternates: { canonical: `/o-banke/${slug}` },
  };
}

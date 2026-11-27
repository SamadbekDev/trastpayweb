import type { ReactNode } from "react";
import ByLang from "@/components/i18n/ByLang";
import { AboutOverview, AboutSubpage } from "@/components/about/AboutViews";
import { findAboutPage } from "@/data/aboutSection";
import AboutBankOverview from "./AboutBankOverview";
import AboutBankPage from "./AboutBankPage";
import type { Metadata } from "next";
import { abGroup, abPage } from "@/data/aboutBank";

/**
 * The Figma design is Russian only: ru shows the new pages, uz / en keep the older translated template
 * (components/about/AboutViews) until the design is translated.
 */
function Localized({ ru, legacy }: { ru: ReactNode; legacy: ReactNode }) {
  return <ByLang ru={ru} uz={legacy} en={legacy} />;
}

export function AboutBankRoute({ slug }: { slug: string }) {
  const ru = <AboutBankPage slug={slug} />;
  return <Localized ru={ru} legacy={findAboutPage(slug) ? <AboutSubpage slug={slug} /> : ru} />;
}

export function AboutBankHome() {
  return <Localized ru={<AboutBankOverview />} legacy={<AboutOverview />} />;
}

/** `metadata` for the static routes `app/o-banke/<slug>/page.tsx`. */
export function aboutBankMetadata(slug: string): Metadata {
  const page = abPage(slug);
  if (!page) return {};
  return {
    title: `${page.title} — О банке`,
    description: `${page.subtitle} ${abGroup(page.group).title} — О банке, ЧАБ «Трастбанк».`,
  };
}

"use client";

import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SiteBrandingProvider } from "@/components/SiteBranding";
import { TrastbankError, TrastbankLoader } from "@/components/PageStatus";
import useHomePageConfig from "@/hooks/useHomePageConfig";
import { findChipIdForSection, resolveChipSection, type SiteSection } from "@/components/shell/sectionChips";
import type { HomePageConfig } from "@/types/pageConfig";
import "@/i18n";

/**
 * Frame of the pages in the new home design («/», /tarify): the site's own header (menu) and footer with the same
 * items and behaviour; the header is re-skinned by `theme`, the page body is redesigned. Same CMS config as «/».
 */
export default function VariantShell({
  initialConfig,
  section = "products",
  theme,
  footerDecor,
  children,
}: {
  initialConfig?: HomePageConfig | null;
  /** the header chip this page belongs to («Продукты банка» on «/», «Тарифы» on /tarify) */
  section?: SiteSection;
  /** Wrapper classes of the design: header theme (.hvh1, .hvh4 + its .hvh4-deep / .hvh4-night skins, see homeNN.css) and its font variables */
  theme: string;
  /** artwork behind the footer content (the design's naqsh + dolphin) */
  footerDecor?: ReactNode;
  children: (config: HomePageConfig) => ReactNode;
}) {
  const { config, loading, error, refetch } = useHomePageConfig(initialConfig);

  if (loading) return <TrastbankLoader />;
  if (error || !config) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-slate-50/50 p-4">
        <TrastbankError onRetry={refetch} />
      </div>
    );
  }

  return (
    <SiteBrandingProvider logo={config.header?.logo} logoText={config.header?.logoText}>
      {/* the header keeps its items and behaviour; the theme only restyles it (data-hdr hooks) to match the design */}
      <div className={`flex min-h-screen flex-col bg-[#FAFAFA] ${theme}`}>
        <Header
          config={config.header}
          activeChipId={findChipIdForSection(config.header?.chips, section)}
          // this page's own chip keeps the visitor here; the other chips open their pages
          onChipSelect={(chip) => resolveChipSection(chip) === section}
        />
        <main className="relative flex-grow">{children(config)}</main>
        <Footer config={config.footer} gutter="home" decor={footerDecor} />
      </div>
    </SiteBrandingProvider>
  );
}

"use client";

import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SiteBrandingProvider } from "@/components/SiteBranding";
import { TrastbankError, TrastbankLoader } from "@/components/PageStatus";
import useHomePageConfig from "@/hooks/useHomePageConfig";
import { findChipIdForSection, resolveChipSection, type SiteSection } from "@/components/shell/sectionChips";
import type { HomePageConfig } from "@/types/pageConfig";
import { Naqsh } from "./shared/Naqsh";
import { DolphinEmblem } from "./shared/Dolphin";
import { fontVars } from "./font";
import "@/i18n";

/**
 * Frame of the pages in the home design («/», /tarify, /dlya-semi, /premium): the site's own header (menu) and footer
 * with the same items and behaviour. The header is re-skinned by .hvh4.hvh4-deep (home.css, data-hdr hooks), the footer
 * gets the girih + dolphin artwork. Same CMS config as «/».
 */
export default function PageShell({
  initialConfig,
  section = "products",
  children,
}: {
  initialConfig?: HomePageConfig | null;
  /** the header chip this page belongs to («Продукты банка» on «/», «Тарифы» on /tarify, …) */
  section?: SiteSection;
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
      <div className={`flex min-h-screen flex-col bg-[#FAFAFA] hvh4 hvh4-deep ${fontVars}`}>
        <Header
          config={config.header}
          activeChipId={findChipIdForSection(config.header?.chips, section)}
          // this page's own chip keeps the visitor here; the other chips open their pages
          onChipSelect={(chip) => resolveChipSection(chip) === section}
        />
        <main className="relative flex-grow">{children(config)}</main>
        <Footer
          config={config.footer}
          gutter="home"
          decor={
            <>
              <Naqsh kind="girih" side="left" className="nq--footer" />
              <DolphinEmblem className="de--footer" />
            </>
          }
        />
      </div>
    </SiteBrandingProvider>
  );
}

"use client";

import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SiteBrandingProvider } from "@/components/SiteBranding";
import { TrastbankError, TrastbankLoader } from "@/components/PageStatus";
import useHomePageConfig from "@/hooks/useHomePageConfig";
import { useLang } from "@/hooks/useLang";
import { findChipIdForSection, resolveChipSection, type SiteSection } from "@/components/shell/sectionChips";
import { buildFooterConfig, getDefaultHeaderConfig } from "@/data/staticShell";
import type { HomePageConfig } from "@/types/pageConfig";
import { Naqsh } from "./shared/Naqsh";
import { DolphinEmblem } from "./shared/Dolphin";
import { fontVars } from "./font";
import SectionNav from "@/components/ui/SectionNav";
import "@/i18n";

/**
 * Frame of every page in the home design («/», /tarify, the catalogs, «О банке», …): the site's own header (menu) and
 * footer with the same items and behaviour. The header is re-skinned by .hvh4.hvh4-deep (home.css, data-hdr hooks), the
 * footer gets the girih + dolphin artwork. Same CMS config as «/».
 *
 * `children` is either the page itself or a function of the CMS config («/» renders its sections from it). Content
 * pages pass `fallback`: when the CMS config cannot be loaded they keep the frame with the built-in header / footer
 * (data/staticShell) instead of a full-screen error — their content does not depend on it.
 */
export default function PageShell({
  initialConfig,
  section = "products",
  fallback = false,
  children,
}: {
  initialConfig?: HomePageConfig | null;
  /** the header chip this page belongs to («Продукты банка» on «/», «Тарифы» on /tarify, …) */
  section?: SiteSection;
  /** render with the built-in header / footer when the CMS config is unavailable */
  fallback?: boolean;
  children: ReactNode | ((config: HomePageConfig) => ReactNode);
}) {
  const { config, loading, error, refetch } = useHomePageConfig(initialConfig);
  const lang = useLang();

  if (loading && !config) return <TrastbankLoader />;
  if ((error || !config) && (!fallback || typeof children === "function")) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-slate-50/50 p-4">
        <TrastbankError onRetry={refetch} />
      </div>
    );
  }

  // header / footer layout is static; phones, contacts and app links come from the CMS
  const header = getDefaultHeaderConfig(lang, config?.footer?.requisites?.callCenter);
  const footer = buildFooterConfig(lang, config?.footer, config?.appBanner);

  return (
    <SiteBrandingProvider logo={header.logo} logoText={header.logoText}>
      <div className={`flex min-h-screen flex-col bg-[#FAFAFA] hvh4 hvh4-deep ${fontVars}`}>
        <Header
          config={header}
          activeChipId={findChipIdForSection(header.chips, section)}
          // this page's own chip keeps the visitor here; the other chips open their pages
          onChipSelect={(chip) => resolveChipSection(chip) === section}
        />
        <main className="relative flex-grow">
          {typeof children === "function" ? (config ? children(config) : null) : children}
        </main>
        <SectionNav />
        <Footer
          config={footer}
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

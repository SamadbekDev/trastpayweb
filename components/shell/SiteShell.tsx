"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HomeContent from "@/components/shell/HomeContent";
import SectionComingSoon from "@/components/shell/SectionComingSoon";
import { SiteBrandingProvider } from "@/components/SiteBranding";
import {
  findChipIdForSection,
  resolveChipSection,
  sectionPath,
  SiteSection,
} from "@/components/shell/sectionChips";
import useHomePageConfig from "@/hooks/useHomePageConfig";
import { prefetchTariffsPage } from "@/hooks/useTariffsPageConfig";
import { TrastbankError, TrastbankLoader } from "@/components/PageStatus";
import { HeaderChip, HomePageConfig } from "@/types/pageConfig";
import type { TariffsPageConfig } from "@/types/tariffs";
import "@/i18n";

const TariffsContent = dynamic(
  () => import("@/components/tariffs/TariffsContent"),
  {
    loading: () => (
      <div className="mx-auto min-h-[60vh] w-full max-w-[1440px] px-4 py-12 lg:px-[60px]">
        <div className="h-10 w-64 rounded-xl bg-[#E8EEF8] animate-pulse" />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="h-44 rounded-2xl bg-[#EEF2F7] animate-pulse" />
          <div className="h-44 rounded-2xl bg-[#EEF2F7] animate-pulse" />
        </div>
      </div>
    ),
  }
);

function sectionFromPath(pathname: string): SiteSection {
  if (pathname.startsWith("/tarify")) return "tariffs";
  if (pathname.startsWith("/dlya-semi")) return "family";
  if (pathname.startsWith("/premium")) return "premium";
  return "products";
}

export default function SiteShell({
  initialSection,
  initialConfig,
  initialTariffs,
}: {
  initialSection?: SiteSection;
  initialConfig?: HomePageConfig | null;
  initialTariffs?: TariffsPageConfig | null;
}) {
  const { config, loading, error, refetch } = useHomePageConfig(initialConfig);
  const [section, setSection] = useState<SiteSection>(() => {
    if (initialSection) return initialSection;
    if (typeof window !== "undefined") {
      return sectionFromPath(window.location.pathname);
    }
    return "products";
  });

  useEffect(() => {
    const onPopState = () => {
      setSection(sectionFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Warm tariffs data & chunk during idle time so switching to «Тарифы» is instant with zero stutter.
  useEffect(() => {
    if (section === "tariffs") return;
    let cancelled = false;
    const warm = () => {
      if (cancelled) return;
      void prefetchTariffsPage().catch(() => undefined);
      void import("@/components/tariffs/TariffsContent").catch(() => undefined);
    };
    if (typeof window !== "undefined" && typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(warm, { timeout: 1800 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }
    const timer = globalThis.setTimeout(warm, 1200);
    return () => {
      cancelled = true;
      globalThis.clearTimeout(timer);
    };
  }, [section]);

  const handleChipSelect = useCallback((chip: HeaderChip) => {
    const next = resolveChipSection(chip);
    if (!next) return false;

    setSection(next);
    const path = sectionPath(next);
    if (window.location.pathname !== path) {
      window.history.replaceState(null, "", path);
    }
    window.scrollTo(0, 0);
    return true;
  }, []);

  if (loading) {
    return <TrastbankLoader />;
  }

  if (error || !config) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-slate-50/50 p-4">
        <TrastbankError onRetry={refetch} />
      </div>
    );
  }

  return (
    <SiteBrandingProvider
      logo={config.header?.logo}
      logoText={config.header?.logoText}
    >
      <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
        <Header
          config={config.header}
          activeChipId={findChipIdForSection(config.header?.chips, section)}
          onChipSelect={handleChipSelect}
        />

        <main key={section} className="section-fade relative flex-grow">
          {section === "products" ? (
            <HomeContent config={config} />
          ) : section === "tariffs" ? (
            <TariffsContent initialConfig={initialTariffs} />
          ) : (
            <SectionComingSoon
              variant={section}
              onBackToProducts={() => {
                setSection("products");
                if (window.location.pathname !== "/") {
                  window.history.replaceState(null, "", "/");
                }
                window.scrollTo(0, 0);
              }}
            />
          )}
        </main>

        <Footer
          config={config.footer}
          gutter={section === "products" ? "home" : "default"}
        />
      </div>
    </SiteBrandingProvider>
  );
}

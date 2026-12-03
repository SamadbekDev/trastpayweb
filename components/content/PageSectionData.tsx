"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { getPageSection } from "@/api/pageService";
import { TrastbankError, TrastbankLoader } from "@/components/PageStatus";
import { useInitialData } from "@/hooks/useInitialData";
import { useLang } from "@/hooks/useLang";
import type { PageSectionContent, PageSectionKey } from "@/types/pages";
import { localizeDeep } from "@/utils/localizeDeep";

type Raw = Record<string, unknown>;

const SectionContext = createContext<Partial<Record<PageSectionKey, Raw>>>({});

/**
 * Gives the pages of a route group (/aktsioneram, /o-banke, /biznes, /obrashcheniya) their CMS section.
 * `initial` is the copy the server layout loaded; without it the section is fetched here once.
 */
export function PageSectionProvider({
  sectionKey,
  initial,
  children,
}: {
  sectionKey: PageSectionKey;
  initial: Raw | null;
  children: ReactNode;
}) {
  const parent = useContext(SectionContext);
  const { data, loading, refetch } = useInitialData(initial, () => getPageSection(sectionKey), {
    key: sectionKey,
    errorMessage: `Failed to load ${sectionKey}`,
  });
  const value = useMemo(() => (data ? { ...parent, [sectionKey]: data } : parent), [parent, sectionKey, data]);

  if (!data && loading) return <TrastbankLoader />;
  if (!data)
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-slate-50/50 p-4">
        <TrastbankError onRetry={refetch} />
      </div>
    );
  return <SectionContext.Provider value={value}>{children}</SectionContext.Provider>;
}

/** The section of the surrounding PageSectionProvider in the current language. */
export function usePageSection<K extends PageSectionKey>(key: K): PageSectionContent[K] {
  const raw = useContext(SectionContext)[key];
  const lang = useLang();
  return useMemo(() => {
    if (!raw) throw new Error(`usePageSection("${key}") outside of its PageSectionProvider`);
    return localizeDeep(raw, lang) as unknown as PageSectionContent[K];
  }, [raw, lang, key]);
}

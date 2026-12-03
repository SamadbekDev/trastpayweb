"use client";

import { OfficesPageConfig } from "@/types/deposits";
import { getOfficesPage } from "@/api/pageService";
import { FALLBACK_OFFICES_CONFIG } from "@/data/fallbackOffices";
import { useInitialData } from "./useInitialData";
import "@/i18n";

interface UseOfficesPageConfigResult {
  config: OfficesPageConfig | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

/** Branches / offices (CMS) with the built-in list as the fallback; `initialConfig` = the server's copy. */
export function useOfficesPageConfig(initialConfig?: OfficesPageConfig | null): UseOfficesPageConfigResult {
  const { data, ...rest } = useInitialData(initialConfig, getOfficesPage, {
    fallback: FALLBACK_OFFICES_CONFIG,
    errorMessage: "Failed to load offices page",
  });
  return { config: data, ...rest };
}

export default useOfficesPageConfig;

"use client";

import { DepositsPageConfig } from "@/types/deposits";
import { getDepositsPage } from "@/api/pageService";
import { useInitialData } from "./useInitialData";
import "@/i18n";

interface UseDepositsPageConfigResult {
  config: DepositsPageConfig | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

/** The deposits catalog (CMS); `initialConfig` = the server's copy (no request on mount). */
export function useDepositsPageConfig(initialConfig?: DepositsPageConfig | null): UseDepositsPageConfigResult {
  const { data, ...rest } = useInitialData(initialConfig, getDepositsPage, { errorMessage: "Failed to load deposits page" });
  return { config: data, ...rest };
}

export default useDepositsPageConfig;

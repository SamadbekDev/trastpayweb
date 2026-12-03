"use client";

import { CardsPageConfig } from "@/types/cards";
import { getCardsPage } from "@/api/pageService";
import { useInitialData } from "./useInitialData";
import "@/i18n";

interface UseCardsPageConfigResult {
  config: CardsPageConfig | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

/** The cards catalog (CMS); `initialConfig` = the server's copy (no request on mount). */
export function useCardsPageConfig(initialConfig?: CardsPageConfig | null): UseCardsPageConfigResult {
  const { data, ...rest } = useInitialData(initialConfig, getCardsPage, { errorMessage: "Failed to load cards page" });
  return { config: data, ...rest };
}

export default useCardsPageConfig;

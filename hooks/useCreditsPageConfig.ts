"use client";

import { useCallback, useMemo } from "react";
import { getCreditById, getCreditsPage } from "@/api/pageService";
import { withCatalogDefaults } from "@/components/credits/creditContent";
import { CreditDetailConfig, CreditsPageConfig } from "@/types/credits";
import { useInitialData } from "./useInitialData";
import "@/i18n";

interface UseCreditsPageConfigResult {
  config: CreditsPageConfig | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

/** The credits catalog (CMS, uz / en filled from the dictionary); `initialConfig` = the server's copy (no request on mount). */
export function useCreditsPageConfig(initialConfig?: CreditsPageConfig | null): UseCreditsPageConfigResult {
  const { data, ...rest } = useInitialData(initialConfig, getCreditsPage, { errorMessage: "Failed to load credits page" });
  const config = useMemo(() => withCatalogDefaults(data), [data]);
  return { config, ...rest };
}

interface UseCreditDetailResult {
  detail: CreditDetailConfig | null;
  loading: boolean;
  notFound: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

const statusOf = (err: Error | null) => (err as (Error & { status?: number }) | null)?.status;

/** One credit (CMS); `initialDetail` = the server's copy for this id. A 404 is reported as `notFound`. */
export function useCreditDetail(id: string | undefined, initialDetail?: CreditDetailConfig | null): UseCreditDetailResult {
  const fetcher = useCallback(() => {
    if (!id) return Promise.reject(Object.assign(new Error("Not found"), { status: 404 }));
    return getCreditById(id);
  }, [id]);
  const { data, error, loading, refetch } = useInitialData(initialDetail, fetcher, {
    key: id ?? "",
    errorMessage: "Failed to load credit",
  });
  const notFound = statusOf(error) === 404;
  return { detail: data, loading, notFound, error: notFound ? null : error, refetch };
}

export default useCreditsPageConfig;

"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface InitialDataResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

/**
 * Data of a page that the server already tried to load (`initial`, `null` when the server request failed):
 * with server data nothing is fetched on mount; without it the client fetches once (skeleton → data / error).
 * `key` re-runs the request when it changes (e.g. the id of a detail page). `fallback` is shown instead of an
 * empty page when the request fails.
 */
export function useInitialData<T>(
  initial: T | null | undefined,
  fetcher: () => Promise<T>,
  { key = "", fallback, errorMessage = "Failed to load data" }: { key?: string; fallback?: T; errorMessage?: string } = {}
): InitialDataResult<T> {
  const [data, setData] = useState<T | null>(initial ?? null);
  const [loading, setLoading] = useState(!initial);
  const [error, setError] = useState<Error | null>(null);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;
  const seq = useRef(0);
  // the key the server's data belongs to: no request on mount for it (also not on StrictMode's second run)
  const initialKey = useRef<string | null>(initial ? key : null);

  const load = useCallback(async () => {
    const id = ++seq.current;
    setLoading(true);
    setError(null);
    try {
      const next = await fetcherRef.current();
      if (id === seq.current) setData(next);
    } catch (err) {
      if (id !== seq.current) return;
      setData(fallback ?? null);
      setError(err instanceof Error ? err : new Error(errorMessage));
    } finally {
      if (id === seq.current) setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `fallback` / `errorMessage` are constants of the caller
  }, [key]);

  useEffect(() => {
    if (initialKey.current === key) return;
    initialKey.current = null;
    void load();
  }, [load, key]);

  return { data, loading, error, refetch: load };
}

export default useInitialData;

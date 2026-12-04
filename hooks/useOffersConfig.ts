"use client";

import { useEffect, useState } from "react";
import { getOffers } from "@/api/pageService";
import type { OffersConfig } from "@/types/pageConfig";

let cachedOffers: OffersConfig | null = null;
let inflight: Promise<OffersConfig> | null = null;

function loadOffers(force = false): Promise<OffersConfig> {
  if (!force && cachedOffers) return Promise.resolve(cachedOffers);
  if (inflight) return inflight;
  inflight = getOffers()
    .then((data) => {
      cachedOffers = data;
      return data;
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

/**
 * «Предложения для вас» from CMS, loaded once per visit (shown from the cache at once, refreshed in the
 * background). `skip` = the page already has them (home, deposit pages) — nothing is requested.
 */
export function useOffersConfig(skip = false): OffersConfig | null {
  const [offers, setOffers] = useState<OffersConfig | null>(() => cachedOffers);

  useEffect(() => {
    if (skip) return;
    let active = true;
    void loadOffers(!cachedOffers)
      .then((data) => {
        if (active) setOffers(data);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [skip]);

  return offers;
}

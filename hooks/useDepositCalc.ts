"use client";

import { useEffect, useState } from "react";
import { calculateDeposit, type DepositCalcRequest, type DepositCalcResponse } from "@/api/calculatorService";

const DEBOUNCE_MS = 250;

/**
 * Deposit income from dashboard-api (`POST /api/calculator/deposit`), debounced so that dragging a slider
 * does not fire a request per pixel. Returns `null` until the first answer, on error, or when `params` is null —
 * callers then show their local estimate.
 */
export function useDepositCalc(params: DepositCalcRequest | null): DepositCalcResponse | null {
  const [data, setData] = useState<DepositCalcResponse | null>(null);
  const key = params ? JSON.stringify(params) : "";

  useEffect(() => {
    if (!key) {
      setData(null);
      return;
    }
    const body = JSON.parse(key) as DepositCalcRequest;
    if (!(body.amount >= 1) || !(body.termMonths >= 1) || !(body.rate >= 0)) {
      setData(null);
      return;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      calculateDeposit(body, ctrl.signal)
        .then((r) => setData(r))
        .catch(() => {
          if (!ctrl.signal.aborted) setData(null);
        });
    }, DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [key]);

  // an answer for older inputs is not returned: while the new one is loading the caller shows its estimate
  if (!data || !params) return null;
  const same =
    data.amount === params.amount &&
    data.termMonths === params.termMonths &&
    data.rate === params.rate &&
    data.capitalization === (params.capitalization ?? false);
  return same ? data : null;
}

import { apiFetch } from "./client";

/** Request of `POST /api/calculator/deposit` (dashboard-api). */
export type DepositCalcRequest = {
  amount: number;
  termMonths: number;
  /** annual rate in percent (20 = 20%) */
  rate: number;
  capitalization?: boolean;
  currency?: "UZS" | "USD" | "EUR";
  /** YYYY-MM-DD; defaults to today (Asia/Tashkent) on the server */
  openDate?: string;
};

export type DepositScheduleRow = {
  no: number;
  date: string;
  balance: number;
  interest: number;
  days: number;
};

export type DepositCalcResponse = {
  currency: "UZS" | "USD" | "EUR";
  amount: number;
  rate: number;
  termMonths: number;
  capitalization: boolean;
  openDate: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  income: number;
  totalAmount: number;
  schedule: DepositScheduleRow[];
};

export async function calculateDeposit(body: DepositCalcRequest, signal?: AbortSignal): Promise<DepositCalcResponse> {
  const res = await apiFetch("/calculator/deposit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok) throw new Error(`calculator/deposit: HTTP ${res.status}`);
  return (await res.json()) as DepositCalcResponse;
}

"use client";

import { useMemo, useState } from "react";

type Rate = { code: string; buy: number; sell: number };

/** Currency conversion on the CMS rates through UZS: the bank buys `from` and sells `to`. */
export function useConverter(rates: Rate[], defaultFrom = "USD", defaultTo = "UZS") {
  const [from, setFromRaw] = useState(defaultFrom);
  const [to, setToRaw] = useState(defaultTo);
  const [amountStr, setAmountStr] = useState("100");

  const map = useMemo(() => {
    const m: Record<string, { buy: number; sell: number }> = { UZS: { buy: 1, sell: 1 } };
    rates.forEach((r) => (m[r.code] = { buy: r.buy || r.sell || 1, sell: r.sell || r.buy || 1 }));
    return m;
  }, [rates]);

  const codes = useMemo(() => ["UZS", ...rates.map((r) => r.code)], [rates]);

  const amount = useMemo(() => {
    const v = Number((amountStr || "0").replace(",", "."));
    return Number.isFinite(v) ? v : 0;
  }, [amountStr]);

  const result = useMemo(() => {
    const inUzs = from === "UZS" ? amount : amount * (map[from]?.buy || 1);
    return to === "UZS" ? inUzs : inUzs / (map[to]?.sell || 1);
  }, [amount, from, to, map]);

  const swap = () => {
    setFromRaw(to);
    setToRaw(from);
    if (amountStr !== "") setAmountStr(String(Math.round(result * 100) / 100));
  };

  const setFrom = (c: string) => (c === to ? swap() : setFromRaw(c));
  const setTo = (c: string) => (c === from ? swap() : setToRaw(c));

  const onAmount = (raw: string) => {
    const cleaned = raw.replace(/\s+/g, "");
    if (cleaned === "") return setAmountStr("");
    if (/^\d*([.,]\d*)?$/.test(cleaned)) setAmountStr(cleaned.replace(/^0+(?=\d)/, ""));
  };

  const display = (() => {
    if (!amountStr) return "";
    const m = amountStr.match(/^(\d*)([.,]\d*)?$/);
    if (!m) return amountStr;
    return `${m[1].replace(/\B(?=(\d{3})+(?!\d))/g, " ")}${m[2] || ""}`;
  })();

  /** price of one `from` unit in `to` */
  const unit = (map[from]?.buy || 1) / (map[to]?.sell || 1);

  return { from, to, setFrom, setTo, codes, amount, display, onAmount, result, unit, swap };
}

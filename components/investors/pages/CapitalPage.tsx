"use client";

import { usePageSection } from "@/components/content/PageSectionData";
import { Callout, Card, CardLead, CardTitle } from "../ui";

/** conic-gradient stops for the capital split (any number of parts, from 12 o'clock clockwise). */
function splitGradient(parts: { color: string; pct: number }[]) {
  let at = 0;
  const stops = parts.map((p) => {
    const from = at;
    at += p.pct;
    return `${p.color} ${from}% ${at}%`;
  });
  return stops.length ? `conic-gradient(${stops.join(", ")})` : "#E6E8EC";
}

/** Donut drawn with a conic gradient: legal entities from 12 o'clock clockwise. */
function Donut({ value, label }: { value: string; label: string }) {
  const split = usePageSection("investors").capitalSplit;
  return (
    <div
      className="relative size-[220px] shrink-0 rounded-full"
      style={{ background: splitGradient(split) }}
    >
      <div className="absolute inset-[42px] flex flex-col items-center justify-center rounded-full bg-white">
        <span className="text-[36px] font-semibold leading-10 text-[#110C30]">{value}</span>
        <span className="text-[11px] font-semibold leading-4 tracking-[0.002em] text-[#636678]">{label}</span>
      </div>
    </div>
  );
}

function Holders({
  title,
  rows,
  withCount,
  tail,
  cols,
}: {
  title: string;
  rows: { id: string; name: string; share: string; count?: string }[];
  withCount?: boolean;
  tail?: string;
  cols: { holder: string; share: string; count: string };
}) {
  return (
    <Card wide>
      <CardTitle>{title}</CardTitle>
      <div className="mt-[27px] overflow-x-auto">
        <div className="min-w-[480px]">
          <div
            className={
              withCount
                ? "grid grid-cols-[minmax(0,1fr)_120px_220px] gap-x-4 pb-3"
                : "grid grid-cols-[minmax(0,1fr)_200px] pb-3"
            }
          >
            <span className="text-xs uppercase leading-4 text-[#636678]">{cols.holder}</span>
            <span className={withCount ? "text-right text-xs uppercase leading-4 text-[#636678]" : "text-xs uppercase leading-4 text-[#636678]"}>
              {cols.share}
            </span>
            {withCount && <span className="text-xs uppercase leading-4 text-[#636678]">{cols.count}</span>}
          </div>
          {rows.map((r) => (
            <div
              key={r.id}
              className={
                withCount
                  ? "grid grid-cols-[minmax(0,1fr)_120px_220px] items-center gap-x-4 border-t border-[#E6E8EC] py-[13px]"
                  : "grid grid-cols-[minmax(0,1fr)_200px] items-center border-t border-[#E6E8EC] py-[13px]"
              }
            >
              <span className="text-sm font-semibold leading-[18px] text-[#110C30]">{r.name}</span>
              <span className="text-right text-sm leading-[18px] text-[#110C30]">{r.share}</span>
              {withCount && <span className="text-right text-sm leading-[18px] text-[#110C30]">{r.count}</span>}
            </div>
          ))}
          <div className="border-t border-[#E6E8EC]" />
        </div>
      </div>
      {tail && <Callout className="mt-[17px]">{tail}</Callout>}
    </Card>
  );
}

export default function CapitalPage() {
  const { capitalStats, capitalSplit, over20, over5, pageTexts } = usePageSection("investors");
  const t = pageTexts.capital;
  const cols = { holder: t.colHolder, share: t.colShare, count: t.colCount };
  return (
    <>
      <Card wide roomy>
        <CardTitle>{t.title}</CardTitle>
        <CardLead>{t.lead}</CardLead>
        <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
          {capitalStats.map((s) => (
            <div key={s.id} className="rounded-[20px] bg-[#F3F6FD] px-6 py-4">
              <p className="text-2xl font-semibold leading-8 text-[#2D6EE3]">{s.value}</p>
              <p className="mt-1 text-xs font-semibold leading-4 tracking-[0.002em] text-[#636678]">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-10">
          <Donut value={t.donutValue} label={t.donutLabel} />
          <div className="w-full min-w-0 md:w-auto md:flex-1">
            <ul className="flex flex-col gap-[14px]">
              {capitalSplit.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3 text-base leading-6 text-[#110C30]">
                    <span className="size-3 rounded-full" style={{ background: p.color }} />
                    {p.label}
                  </span>
                  <span className="text-sm font-semibold leading-5 text-[#110C30]">{p.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-5 text-[#636678]">{t.splitNote}</p>
          </div>
        </div>
      </Card>
      <Holders title={t.over20Title} rows={over20} withCount cols={cols} />
      <Holders title={t.over5Title} rows={over5} tail={t.over5Note || undefined} cols={cols} />
    </>
  );
}

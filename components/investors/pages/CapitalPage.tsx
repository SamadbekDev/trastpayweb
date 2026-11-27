"use client";

import { CAPITAL_SPLIT, CAPITAL_STATS, OVER_20, OVER_5 } from "@/data/investorsContent";
import { Callout, Card, CardLead, CardTitle } from "../ui";

/** Donut drawn with a conic gradient: legal entities from 12 o'clock clockwise. */
function Donut() {
  const [a, b] = CAPITAL_SPLIT;
  return (
    <div
      className="relative size-[220px] shrink-0 rounded-full"
      style={{ background: `conic-gradient(${a.color} 0 ${a.pct}%, ${b.color} ${a.pct}% 100%)` }}
    >
      <div className="absolute inset-[42px] flex flex-col items-center justify-center rounded-full bg-white">
        <span className="text-[36px] font-semibold leading-10 text-[#110C30]">912+</span>
        <span className="text-[11px] font-semibold leading-4 tracking-[0.002em] text-[#636678]">акционеров</span>
      </div>
    </div>
  );
}

function Holders({
  title,
  rows,
  withCount,
  tail,
}: {
  title: string;
  rows: { name: string; share: string; count?: string }[];
  withCount?: boolean;
  tail?: string;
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
            <span className="text-xs uppercase leading-4 text-[#636678]">Акционер</span>
            <span className={withCount ? "text-right text-xs uppercase leading-4 text-[#636678]" : "text-xs uppercase leading-4 text-[#636678]"}>
              Доля
            </span>
            {withCount && <span className="text-xs uppercase leading-4 text-[#636678]">Количество акций, шт.</span>}
          </div>
          {rows.map((r) => (
            <div
              key={r.name}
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
  return (
    <>
      <Card wide roomy>
        <CardTitle>Акционерный капитал</CardTitle>
        <CardLead>Данные публичных страниц сайта. Дата среза уточняется у владельца контента.</CardLead>
        <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
          {CAPITAL_STATS.map((s) => (
            <div key={s.label} className="rounded-[20px] bg-[#F3F6FD] px-6 py-4">
              <p className="text-2xl font-semibold leading-8 text-[#2D6EE3]">{s.value}</p>
              <p className="mt-1 text-xs font-semibold leading-4 tracking-[0.002em] text-[#636678]">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-10">
          <Donut />
          <div className="w-full min-w-0 md:w-auto md:flex-1">
            <ul className="flex flex-col gap-[14px]">
              {CAPITAL_SPLIT.map((p) => (
                <li key={p.label} className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3 text-base leading-6 text-[#110C30]">
                    <span className="size-3 rounded-full" style={{ background: p.color }} />
                    {p.label}
                  </span>
                  <span className="text-sm font-semibold leading-5 text-[#110C30]">{p.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-5 text-[#636678]">
              Распределение долей между юридическими и физическими лицами по данным страницы «Структура капитала».
            </p>
          </div>
        </div>
      </Card>
      <Holders title="Владельцы свыше 20%" rows={OVER_20} withCount />
      <Holders
        title="Владельцы свыше 5%"
        rows={OVER_5}
        tail="Формулировку «свыше 5%» нужно согласовать с владельцем контента: в списке есть доля ровно 5,00%."
      />
    </>
  );
}

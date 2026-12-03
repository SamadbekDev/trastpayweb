"use client";

import { usePageSection } from "@/components/content/PageSectionData";
import { Callout, Card, CardLead, CardTitle } from "../ui";
import { DocGrid } from "./DocSections";

function Bars() {
  const bars = usePageSection("investors").dividendBars;
  const scale = 180 / Math.max(1, ...bars.map((b) => b.value));
  return (
    <div className="mt-4">
      <h3 className="text-2xl font-semibold leading-8 text-[#110C30]">Дивиденды по обыкновенным акциям, млн сум</h3>
      <div className="mt-6 overflow-x-auto">
        <div className="relative flex h-[252px] min-w-[400px] items-end gap-12 border-b border-[#E6E8EC] px-6 pb-[25px]">
          {bars.map((b) => (
            <div key={b.id} className="relative flex w-24 flex-col items-center justify-end">
              <span className="mb-2 text-sm font-semibold leading-5 text-[#110C30]">
                {b.value.toLocaleString("ru-RU").replace(/ /g, " ")}
              </span>
              <div
                className={`w-full rounded-t-[8px] ${b.active ? "bg-[#2D6EE3]" : "bg-[#B7CBF4]"}`}
                style={{ height: Math.max(Math.round(b.value * scale), 4) }}
              />
              <span className="absolute -bottom-[25px] text-xs font-semibold leading-4 text-[#636678]">{b.year}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DividendsPage() {
  const { dividendRows, profitDocs } = usePageSection("investors");
  return (
    <>
      <Card wide>
        <CardTitle>Дивиденды 2022–2024</CardTitle>
        <CardLead>Данные за 2025 год в таблице на сайте пока не опубликованы.</CardLead>
        <div className="mt-[30px] overflow-x-auto">
          <div className="min-w-[560px]">
            <div className="grid grid-cols-[minmax(0,1fr)_146px_146px_146px] pb-3 text-xs uppercase leading-4 text-[#636678]">
              <span>Показатель</span>
              {["2022", "2023", "2024"].map((y) => (
                <span key={y} className="text-right">
                  {y}
                </span>
              ))}
            </div>
            {dividendRows.map((r) => (
              <div
                key={r.id}
                className="grid grid-cols-[minmax(0,1fr)_146px_146px_146px] items-center border-t border-[#E6E8EC] py-3 text-sm leading-5 text-[#110C30]"
              >
                <span className="max-w-[400px] font-semibold">{r.label}</span>
                {r.values.map((v) => (
                  <span key={v.id} className="text-right">
                    {v.text}
                  </span>
                ))}
              </div>
            ))}
            <div className="border-t border-[#E6E8EC]" />
          </div>
        </div>
        <Bars />
      </Card>
      <Card wide>
        <CardTitle>Распределение прибыли и дивидендная политика</CardTitle>
        <div className="mt-4">
          <DocGrid docs={profitDocs} />
        </div>
        <Callout className="mt-4">
          Более новые решения о распределении прибыли публикуются в материалах общих собраний и существенных фактах.
        </Callout>
      </Card>
      <Card wide>
        <CardTitle>Управление ценных бумаг</CardTitle>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {[
            { phone: "+998 78 140-00-88", label: "основной телефон" },
            { phone: "+998 71 207-36-44", label: "внутр. 11473, 11475" },
          ].map((p) => (
            <div key={p.phone} className="rounded-[16px] bg-[#F3F6FD] px-6 py-4">
              <p className="text-2xl font-semibold leading-8 text-[#2D6EE3]">{p.phone}</p>
              <p className="mt-1 text-xs font-semibold leading-4 tracking-[0.002em] text-[#636678]">{p.label}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

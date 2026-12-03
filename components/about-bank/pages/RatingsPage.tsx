"use client";

import { usePageSection } from "@/components/content/PageSectionData";
import { TH } from "../styles";
import { Card, DocGrid, H2 } from "../ui";

const COLS = "sm:grid-cols-[298px_196px_216px_minmax(0,1fr)]";

export default function RatingsPage() {
  const r = usePageSection("about").ratings;
  return (
    <Card>
      <div className="flex flex-col rounded-[20px] bg-[#F3F6FD] px-6 pb-[25px] pt-6 sm:flex-row sm:items-center sm:pl-0">
        <div className="flex shrink-0 items-center justify-center text-[56px] font-semibold leading-[64px] text-[#2D6EE3] sm:w-[221px] sm:pr-0">
          {r.value}
        </div>
        <div className="min-w-0 sm:pl-0">
          <p className="text-xs font-semibold uppercase leading-4 text-[#2D6EE3]">
            {r.source}
          </p>
          <h2 className="mt-[5px] text-2xl font-semibold leading-8 text-[#110C30]">{r.title}</h2>
          <p className="mt-1.5 text-sm leading-5 text-[#636678] sm:max-w-[600px]">
            {r.text}
          </p>
        </div>
      </div>
      <H2 className="mt-4">История рейтингов</H2>
      <div className="mt-[11px] text-sm leading-5 text-[#110C30]">
        <div className={`hidden gap-0 border-b border-[#E6E8EC] pb-[9px] pt-4 sm:grid ${COLS} ${TH}`}>
          <span>Агентство</span>
          <span>Дата</span>
          <span>Рейтинг</span>
          <span>Прогноз</span>
        </div>
        {r.history.map((h) => (
          <div key={h.id} className={`grid grid-cols-2 gap-x-4 gap-y-1 border-b border-[#E6E8EC] py-[10px] ${COLS} sm:gap-0`}>
            <span className="font-semibold">{h.agency}</span>
            <span>
              <span className="text-[#636678] sm:hidden">Дата: </span>
              {h.date}
            </span>
            <span>
              <span className="text-[#636678] sm:hidden">Рейтинг: </span>
              {h.rating}
            </span>
            <span>
              <span className="text-[#636678] sm:hidden">Прогноз: </span>
              {h.outlook}
            </span>
          </div>
        ))}
      </div>
      <DocGrid className="mt-4" oddWidth={null} items={r.docs.map((d) => ({ ...d, meta: `PDF, ${d.meta}` }))} />
    </Card>
  );
}

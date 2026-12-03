"use client";

import { usePageSection } from "@/components/content/PageSectionData";
import { Card, CardLead, CardTitle, cx } from "../ui";

/** «Фамилия Имя Отчество» → «ФИ». */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

export default function BoardPage() {
  const { board } = usePageSection("investors");
  return (
    <Card wide>
      <CardTitle>Состав Наблюдательного совета</CardTitle>
      <CardLead>Срез данных: 22.05.2026. Фотографии членов совета — по согласованию.</CardLead>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {board.map((m) => (
          <article
            key={m.id}
            className={cx(
              "rounded-[20px] bg-white px-6 pb-6 pt-[25px]",
              m.chair ? "border-2 border-[#2D6EE3] px-[23px] pb-[23px] pt-[23px]" : "border border-[#E6E8EC]"
            )}
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-[#EEF3FF] text-2xl font-normal leading-8 text-[#2D6EE3]">
              {initials(m.name)}
            </span>
            <span className="mt-[19px] inline-block rounded-full bg-[#F3F6FD] px-2.5 py-0.5 text-[11px] font-semibold leading-4 text-[#2D6EE3]">
              {m.chair ? "Председатель" : "Член совета"}
            </span>
            <h3 className="mt-[9px] text-2xl font-semibold leading-8 text-[#110C30]">{m.name}</h3>
            <p className="mt-3 text-sm leading-5 text-[#636678]">{m.role}</p>
          </article>
        ))}
      </div>
    </Card>
  );
}

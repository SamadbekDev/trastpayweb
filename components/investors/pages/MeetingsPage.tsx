"use client";

import { useState } from "react";
import { usePageSection } from "@/components/content/PageSectionData";
import { Callout, Card, CardLead, CardTitle, Chip, Chips, cx } from "../ui";

const FILTERS = [
  { label: "Все" },
  { label: "Годовые", kind: "Годовое" },
  { label: "Внеочередные", kind: "Внеочередное" },
  { label: "2026", year: "2026" },
  { label: "2025", year: "2025" },
  { label: "2024", year: "2024" },
  { label: "2023", year: "2023" },
  { label: "Архив", archive: true },
];

export default function MeetingsPage() {
  const [active, setActive] = useState(0);
  const f = FILTERS[active];
  const rows = usePageSection("investors").meetings.filter((m) => {
    if (f.archive) return false;
    if (f.kind) return m.kind === f.kind;
    if (f.year) return m.year === f.year;
    return true;
  });
  return (
    <Card wide>
      <CardTitle>Собрания акционеров</CardTitle>
      <CardLead>
        Объявления о годовых и внеочередных собраниях. Материалы, протоколы и итоги прикрепляются к карточке собрания.
      </CardLead>
      <Chips className="mt-4">
        {FILTERS.map((x, i) => (
          <Chip key={x.label} active={i === active} onClick={() => setActive(i)}>
            {x.label}
          </Chip>
        ))}
      </Chips>
      <ul className="mt-[18px] flex flex-col gap-4">
        {rows.map((m) => (
          <li
            key={m.id}
            className="flex items-center gap-6 rounded-[16px] border border-[#E6E8EC] p-6"
          >
            <span className="flex h-16 w-[85px] shrink-0 flex-col items-center justify-center rounded-[12px] bg-[#F3F6FD]">
              <span className="text-2xl font-semibold leading-8 text-[#2D6EE3]">{m.day}</span>
              <span className="text-xs font-semibold leading-4 text-[#636678]">{m.year}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex gap-2">
                <span
                  className={cx(
                    "rounded-full px-2.5 py-0.5 text-xs font-semibold leading-4",
                    m.kind === "Годовое" ? "bg-[#EAF0FD] text-[#2D6EE3]" : "bg-[#FDEFC9] text-[#9A5B05]"
                  )}
                >
                  {m.kind}
                </span>
                <span className="rounded-full bg-[#EFF0F4] px-2.5 py-0.5 text-xs font-semibold leading-4 text-[#636678]">
                  Прошедшее
                </span>
              </span>
              <span className="mt-1.5 block text-sm font-semibold leading-5 text-[#110C30]">{m.title}</span>
              <span className="mt-0.5 block text-xs leading-4 text-[#636678]">
                Дата публикации: {m.published} · материалы, протокол и итоги — в карточке
              </span>
            </span>
            <span aria-hidden className="shrink-0 text-2xl leading-8 text-[#2D6EE3]">
              →
            </span>
          </li>
        ))}
      </ul>
      <Callout className="mt-4">
        Архив событий 2021, 2019, 2017 и более ранних лет. Поля карточки: дата публикации, дата и время собрания, тип,
        формат и место, дата закрытия реестра, повестка, материалы, форма голосования, протокол, итоги, статус.
      </Callout>
    </Card>
  );
}

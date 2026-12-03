"use client";

import { useState } from "react";
import type { PageYearDocs as YearDocs } from "@/types/pages";
import { Callout, Card, CardLead, CardTitle, Chip, Chips, DocCard } from "../ui";

/**
 * «Финансовая отчётность и аудит», «Отчёты эмитента» and «Оценка Comply or Explain»:
 * filter chips + a list of years, each with a grid of PDF cards.
 */
export default function YearDocsPage({
  title,
  lead,
  note,
  tail,
  filters,
  years,
  wide,
}: {
  title: string;
  lead: string;
  note?: string;
  tail?: string;
  filters?: { label: string; tag?: string }[];
  years: YearDocs[];
  /** 48px side padding of the card (Comply or Explain). */
  wide?: boolean;
}) {
  const [active, setActive] = useState(0);
  const tag = filters?.[active]?.tag;
  const rows = years
    .map((y) => ({ ...y, docs: tag ? y.docs.filter((d) => d.tags?.includes(tag)) : y.docs }))
    .filter((y) => y.docs.length > 0);

  return (
    <Card wide={wide}>
      <CardTitle>{title}</CardTitle>
      <CardLead>{lead}</CardLead>
      {note && <Callout className="mt-[26px]">{note}</Callout>}
      {filters && (
        <Chips className={note ? "mt-[42px]" : "mt-4"}>
          {filters.map((f, i) => (
            <Chip key={f.label} active={i === active} onClick={() => setActive(i)}>
              {f.label}
            </Chip>
          ))}
        </Chips>
      )}
      <div className={filters ? "mt-[18px]" : "mt-4"}>
        {rows.map((y) => (
          <div
            key={y.year}
            className="grid grid-cols-1 gap-3 border-t border-[#E6E8EC] pb-[29px] pt-[15px] sm:grid-cols-[104px_minmax(0,1fr)] sm:gap-0"
          >
            <p className="text-2xl font-semibold leading-8 text-[#2D6EE3]">{y.year}</p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {y.docs.map((d) => (
                <DocCard
                  key={d.title}
                  title={d.title}
                  meta={d.meta}
                  href={d.href}
                  className={y.docs.length === 1 ? "md:w-[calc(100%+17px)]" : undefined}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      {tail && <Callout>{tail}</Callout>}
    </Card>
  );
}

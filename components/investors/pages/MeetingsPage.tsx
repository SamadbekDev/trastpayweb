"use client";

import { useState } from "react";
import { usePageSection } from "@/components/content/PageSectionData";
import { Callout, Card, CardLead, CardTitle, Chip, Chips, cx } from "../ui";

/** `kind` of a meeting in the CMS is a type key (the Russian word), the shown badge comes from the page texts. */
const ANNUAL = "Годовое";
const EXTRA = "Внеочередное";

type Filter = { label: string; kind?: string; year?: string; archive?: boolean };

export default function MeetingsPage() {
  const { meetings, pageTexts } = usePageSection("investors");
  const t = pageTexts.meetings;
  const years = [...new Set(meetings.map((m) => m.year).filter(Boolean))].sort((a, b) => b.localeCompare(a));
  const filters: Filter[] = [
    { label: t.filterAll },
    { label: t.filterAnnual, kind: ANNUAL },
    { label: t.filterExtra, kind: EXTRA },
    ...years.map((y) => ({ label: y, year: y })),
    { label: t.filterArchive, archive: true },
  ];
  const [active, setActive] = useState(0);
  const f = filters[active] ?? filters[0];
  const rows = meetings.filter((m) => {
    if (f.archive) return false;
    if (f.kind) return m.kind === f.kind;
    if (f.year) return m.year === f.year;
    return true;
  });
  return (
    <Card wide>
      <CardTitle>{t.title}</CardTitle>
      <CardLead>{t.lead}</CardLead>
      <Chips className="mt-4">
        {filters.map((x, i) => (
          <Chip key={`${i}-${x.label}`} active={i === active} onClick={() => setActive(i)}>
            {x.label}
          </Chip>
        ))}
      </Chips>
      <ul className="mt-[18px] flex flex-col gap-4">
        {rows.map((m) => (
          <li key={m.id} className="flex items-center gap-6 rounded-[16px] border border-[#E6E8EC] p-6">
            <span className="flex h-16 w-[85px] shrink-0 flex-col items-center justify-center rounded-[12px] bg-[#F3F6FD]">
              <span className="text-2xl font-semibold leading-8 text-[#2D6EE3]">{m.day}</span>
              <span className="text-xs font-semibold leading-4 text-[#636678]">{m.year}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex gap-2">
                <span
                  className={cx(
                    "rounded-full px-2.5 py-0.5 text-xs font-semibold leading-4",
                    m.kind === ANNUAL ? "bg-[#EAF0FD] text-[#2D6EE3]" : "bg-[#FDEFC9] text-[#9A5B05]"
                  )}
                >
                  {m.kind === ANNUAL ? t.annual : m.kind === EXTRA ? t.extra : m.kind}
                </span>
                <span className="rounded-full bg-[#EFF0F4] px-2.5 py-0.5 text-xs font-semibold leading-4 text-[#636678]">{t.past}</span>
              </span>
              <span className="mt-1.5 block text-sm font-semibold leading-5 text-[#110C30]">{m.title}</span>
              <span className="mt-0.5 block text-xs leading-4 text-[#636678]">
                {t.publishedLabel}: {m.published}
                {t.cardNote ? ` · ${t.cardNote}` : ""}
              </span>
            </span>
            <span aria-hidden className="shrink-0 text-2xl leading-8 text-[#2D6EE3]">
              →
            </span>
          </li>
        ))}
      </ul>
      {t.archiveNote && <Callout className="mt-4">{t.archiveNote}</Callout>}
    </Card>
  );
}

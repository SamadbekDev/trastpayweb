"use client";

import { useState } from "react";
import { usePageSection } from "@/components/content/PageSectionData";
import { Card, CardLead, CardTitle, Chip, Chips } from "../ui";

export default function FactsPage() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const { facts, pageTexts } = usePageSection("investors");
  const t = pageTexts.facts;
  const needle = q.trim().toLowerCase();
  const rows = facts.filter((f) => !needle || f.title.toLowerCase().includes(needle) || f.code.includes(needle));
  return (
    <Card wide>
      <CardTitle>{t.title}</CardTitle>
      <CardLead>{t.lead}</CardLead>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t.search}
        aria-label={t.search}
        className="inv-input mt-4 h-[45px] w-full rounded-[16px] border border-[#E6E8EC] bg-white px-4 text-sm leading-5 text-[#110C30] outline-none placeholder:text-[#636678] focus:border-[#2D6EE3]"
      />
      <Chips className="mt-4">
        {t.filters.map((f, i) => (
          <Chip key={f.id} active={i === active} onClick={() => setActive(i)}>
            {f.text}
          </Chip>
        ))}
      </Chips>
      <ul className="mt-4">
        {rows.map((f) => (
          <li
            key={f.code}
            className="flex items-center gap-4 border-t border-[#E6E8EC] py-3.5 last:border-b"
          >
            <span className="flex h-8 w-14 shrink-0 items-center justify-center rounded-[10px] bg-[#EEF3FF] text-sm font-semibold leading-5 text-[#2D6EE3]">
              {f.code}
            </span>
            <span className="min-w-0 flex-1 text-sm leading-5 text-[#110C30]">{f.title}</span>
            <span className="shrink-0 text-sm font-semibold leading-5 text-[#2D6EE3]">{t.records} →</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

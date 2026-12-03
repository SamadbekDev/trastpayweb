"use client";

import { useState } from "react";
import { usePageSection } from "@/components/content/PageSectionData";
import { Card, CardLead, CardTitle, Chip, Chips } from "../ui";

const FILTERS = ["Все годы", "2026", "2025", "2024", "Акции", "Облигации"];

export default function FactsPage() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const needle = q.trim().toLowerCase();
  const rows = usePageSection("investors").facts.filter((f) => !needle || f.title.toLowerCase().includes(needle) || f.code.includes(needle));
  return (
    <Card wide>
      <CardTitle>Реестр существенных фактов</CardTitle>
      <CardLead>Единый реестр событий с кодом, датой, типом и файлом.</CardLead>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Поиск по названию или коду факта"
        aria-label="Поиск по названию или коду факта"
        className="inv-input mt-4 h-[45px] w-full rounded-[16px] border border-[#E6E8EC] bg-white px-4 text-sm leading-5 text-[#110C30] outline-none placeholder:text-[#636678] focus:border-[#2D6EE3]"
      />
      <Chips className="mt-4">
        {FILTERS.map((f, i) => (
          <Chip key={f} active={i === active} onClick={() => setActive(i)}>
            {f}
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
            <span className="shrink-0 text-sm font-semibold leading-5 text-[#2D6EE3]">Записи →</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

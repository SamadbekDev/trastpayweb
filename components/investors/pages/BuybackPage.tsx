"use client";

import { usePageSection } from "@/components/content/PageSectionData";
import { Card, CardTitle, EmptyNote } from "../ui";

export default function BuybackPage() {
  const t = usePageSection("investors").pageTexts.buyback;
  return (
    <Card wide>
      <CardTitle>{t.title}</CardTitle>
      <p className="mt-4 text-base leading-6 text-[#110C30]">{t.text}</p>
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {t.steps.map((s, i) => (
          <div key={s.id} className="rounded-[16px] border border-[#E6E8EC] px-6 py-6">
            <p className="text-xs font-semibold leading-4 text-[#2D6EE3]">{String(i + 1).padStart(2, "0")}</p>
            <p className="mt-2 text-2xl font-semibold leading-8 text-[#110C30]">{s.title}</p>
            <p className="mt-2 text-sm leading-5 text-[#636678]">{s.text}</p>
          </div>
        ))}
      </div>
      {t.emptyTitle && (
        <EmptyNote title={t.emptyTitle} className="mt-4">
          {t.emptyText}
        </EmptyNote>
      )}
    </Card>
  );
}

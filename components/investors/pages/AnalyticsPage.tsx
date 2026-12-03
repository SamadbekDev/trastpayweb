"use client";

import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { usePageSection } from "@/components/content/PageSectionData";
import { Card, CardTitle, EmptyNote } from "../ui";

export default function AnalyticsPage() {
  const t = usePageSection("investors").pageTexts.analytics;
  const read = <p className="mt-2 text-sm font-semibold leading-5 text-[#2D6EE3]">{t.read} →</p>;
  return (
    <Card wide>
      <CardTitle>{t.title}</CardTitle>
      <article className="mt-4 flex flex-col gap-6 rounded-[24px] border border-[#E6E8EC] p-4 sm:flex-row sm:items-center">
        <div className="flex h-[198px] w-full shrink-0 flex-col items-center justify-center gap-1 rounded-[16px] border border-dashed border-[#A9BCE8] bg-[#EEF3FF] text-center sm:w-[318px]">
          <ImageIcon aria-hidden size={36} strokeWidth={1.5} className="text-[#2D6EE3]" />
          <p className="mt-2 text-sm font-semibold leading-5 text-[#2D6EE3]">{t.imageStub}</p>
          <p className="text-xs font-semibold leading-4 text-[#636678]">{t.coverCaption}</p>
        </div>
        <div className="min-w-0">
          <div className="flex gap-2">
            {t.badge && <span className="rounded-full bg-[#EFF0F4] px-2.5 py-0.5 text-xs font-semibold leading-4 text-[#636678]">{t.badge}</span>}
            {t.year && <span className="rounded-full bg-[#EAF0FD] px-2.5 py-0.5 text-xs font-semibold leading-4 text-[#2D6EE3]">{t.year}</span>}
          </div>
          <h3 className="mt-3 text-2xl font-semibold leading-8 text-[#110C30]">{t.reviewTitle}</h3>
          <p className="mt-2 text-sm leading-5 text-[#636678]">{t.reviewText}</p>
          {t.reviewHref ? (
            <Link href={t.reviewHref} className="hover:underline">
              {read}
            </Link>
          ) : (
            read
          )}
        </div>
      </article>
      {t.emptyTitle && (
        <EmptyNote title={t.emptyTitle} className="mt-4">
          {t.emptyText}
        </EmptyNote>
      )}
    </Card>
  );
}

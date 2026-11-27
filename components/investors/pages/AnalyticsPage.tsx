"use client";

import { ImageIcon } from "lucide-react";
import { Card, CardTitle, EmptyNote } from "../ui";

export default function AnalyticsPage() {
  return (
    <Card wide>
      <CardTitle>Обзоры</CardTitle>
      <article className="mt-4 flex flex-col gap-6 rounded-[24px] border border-[#E6E8EC] p-4 sm:flex-row sm:items-center">
        <div className="flex h-[198px] w-full shrink-0 flex-col items-center justify-center gap-1 rounded-[16px] border border-dashed border-[#A9BCE8] bg-[#EEF3FF] text-center sm:w-[318px]">
          <ImageIcon aria-hidden size={36} strokeWidth={1.5} className="text-[#2D6EE3]" />
          <p className="mt-2 text-sm font-semibold leading-5 text-[#2D6EE3]">Заглушка изображения</p>
          <p className="text-xs font-semibold leading-4 text-[#636678]">Обложка обзора: итоги 2021 года</p>
        </div>
        <div className="min-w-0">
          <div className="flex gap-2">
            <span className="rounded-full bg-[#EFF0F4] px-2.5 py-0.5 text-xs font-semibold leading-4 text-[#636678]">Архив</span>
            <span className="rounded-full bg-[#EAF0FD] px-2.5 py-0.5 text-xs font-semibold leading-4 text-[#2D6EE3]">2021</span>
          </div>
          <h3 className="mt-3 text-2xl font-semibold leading-8 text-[#110C30]">
            2021 год — плодотворный год для Трастбанка
          </h3>
          <p className="mt-2 text-sm leading-5 text-[#636678]">
            Аналитический материал об итогах работы банка за 2021 год.
          </p>
          <p className="mt-2 text-sm font-semibold leading-5 text-[#2D6EE3]">Читать обзор →</p>
        </div>
      </article>
      <EmptyNote title="Новые обзоры готовятся" className="mt-4">
        Раздел будет пополняться регулярными материалами о результатах банка.
      </EmptyNote>
    </Card>
  );
}

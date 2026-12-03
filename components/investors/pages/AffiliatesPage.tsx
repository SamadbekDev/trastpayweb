"use client";

import { usePageSection } from "@/components/content/PageSectionData";
import { Card, CardLead, CardTitle } from "../ui";

export default function AffiliatesPage() {
  const { affiliates, affiliateKinds } = usePageSection("investors");
  return (
    <>
      <Card wide>
        <CardTitle>Доли банка в обществах</CardTitle>
        <CardLead>Срез: 22.05.2026. Указана доля банка в уставном капитале обществ, а не их доля в банке.</CardLead>
        <ul className="mt-[15px]">
          {affiliates.map((a) => (
            <li
              key={a.id}
              className="grid grid-cols-[minmax(0,1fr)_72px] items-center gap-x-3 gap-y-2 border-b border-[#E6E8EC] py-4 sm:grid-cols-[320px_minmax(0,450px)_1fr_72px] sm:gap-x-0"
            >
              <span className="col-span-2 text-sm font-semibold leading-5 text-[#110C30] sm:col-span-1">{a.name}</span>
              <span className="h-2 rounded-full bg-[#EEF3FF] sm:col-start-2">
                <span
                  className="block h-2 rounded-full bg-[#2D6EE3]"
                  style={{ width: `${(a.pct * 0.727).toFixed(2)}%` }}
                />
              </span>
              <span className="hidden sm:block" />
              <span className="text-right text-sm font-semibold leading-5 text-[#2D6EE3]">{a.text}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Card wide>
        <CardTitle>Кто публикуется в перечне</CardTitle>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {affiliateKinds.map((k) => (
            <div key={k.id} className="rounded-[16px] bg-[#F3F6FD] px-6 py-6">
              <p className="text-sm font-semibold leading-5 text-[#110C30]">{k.title}</p>
              <p className="mt-1 text-sm leading-5 text-[#636678]">{k.text}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

"use client";

import { usePageSection } from "@/components/content/PageSectionData";
import type { ManagementMember } from "@/types/pages";
import { Card } from "../ui";

/** «Фамилия Имя Отчество» → «ФИ». */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

function MemberCard({ m, bookingUrl }: { m: ManagementMember; bookingUrl: string }) {
  const rows: [string, string][] = [
    ["Образование", m.education],
    ["Стаж", m.experience],
    ["Приём граждан", m.hours],
  ];
  return (
    <article className="flex gap-4 rounded-[20px] border border-[#E6E8EC] bg-white p-6">
      <span
        aria-hidden
        className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#F3F6FD] text-sm font-semibold leading-5 text-[#2D6EE3]"
      >
        {initials(m.name)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <h2 className="text-2xl font-semibold leading-8 text-[#110C30]">{m.name}</h2>
        <p className="mt-1.5 text-sm font-semibold leading-5 text-[#2D6EE3]">{m.position}</p>
        <p className="mt-1.5 text-sm leading-5 text-[#636678]">{m.duties}</p>
        <dl className="mt-[13px] flex flex-col gap-[3.5px] text-xs leading-[16.5px]">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[116px_minmax(0,1fr)] gap-0">
              <dt className="text-[#636678]">{k}</dt>
              <dd className="font-semibold text-[#110C30]">{v}</dd>
            </div>
          ))}
        </dl>
        <div
          className="mt-auto flex items-center justify-between gap-3 pt-[15px]"
        >
          {m.phone.trim() ? (
            <a
              href={`tel:${m.phone.replace(/[^\d+]/g, "")}`}
              className="text-sm font-semibold leading-5 text-[#2D6EE3] hover:underline"
            >
              {m.phone}
            </a>
          ) : (
            <span className="text-sm font-semibold leading-5 text-[#2D6EE3]">Телефон не указан</span>
          )}
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex shrink-0 items-center rounded-[10px] bg-[#2D6EE3] px-4 h-11 lg:h-10 text-[13px] font-semibold leading-5 text-white transition-colors hover:bg-[#2459C0]`}
          >
            Записаться на приём
          </a>
        </div>
      </div>
    </article>
  );
}

export default function BoardPage() {
  const { bookingUrl, members } = usePageSection("about").management;
  return (
    <Card>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {members.map((m) => (
          <MemberCard key={m.id} m={m} bookingUrl={bookingUrl} />
        ))}
      </div>
    </Card>
  );
}

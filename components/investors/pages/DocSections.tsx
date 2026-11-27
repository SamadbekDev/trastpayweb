"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { InvDoc } from "@/data/investorsContent";
import { Card, CardLead, CardTitle, DocCard, EmptyNote } from "../ui";

/** Two-column grid of PDF cards; an odd last card is a little wider (as in the Figma frames). */
export function DocGrid({ docs }: { docs: InvDoc[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-3 gap-y-4 md:grid-cols-2">
      {docs.map((d, i) => (
        <DocCard
          key={d.title}
          title={d.title}
          meta={d.meta}
          href={d.href}
          className={i === docs.length - 1 && docs.length % 2 === 1 ? "md:min-h-[98px] md:w-[calc(100%+16px)]" : undefined}
        />
      ))}
    </div>
  );
}

/** «Эмиссии ценных бумаг»: shares + two empty sections. */
export function SecuritiesPage({ docs }: { docs: InvDoc[] }) {
  return (
    <>
      <Card wide>
        <CardTitle>Акции</CardTitle>
        <CardLead>Проспекты эмиссий и решения о выпуске акций.</CardLead>
        <div className="mt-4">
          <DocGrid docs={docs} />
        </div>
      </Card>
      <Card wide>
        <CardTitle>Корпоративные облигации</CardTitle>
        <EmptyNote title="Документы пока не опубликованы" className="mt-4">
          На странице облигаций нет карточек документов. Статус выпусков уточняется — нужна проверка архива CMS.
        </EmptyNote>
      </Card>
      <Card wide>
        <CardTitle>Депозитные сертификаты</CardTitle>
        <EmptyNote title="Документы пока не опубликованы" className="mt-4">
          На странице депозитных сертификатов нет карточек документов. Статус уточняется — нужна проверка архива CMS.
        </EmptyNote>
      </Card>
    </>
  );
}

export function CorporateDocsPage({ docs, codeHref }: { docs: InvDoc[]; codeHref: string }): ReactNode {
  return (
    <>
      <Card wide>
        <CardTitle>Внутренние положения</CardTitle>
        <CardLead>Документы корпоративного управления. Язык указан, если документ опубликован только на узбекском.</CardLead>
        <div className="mt-4">
          <DocGrid docs={docs} />
        </div>
      </Card>
      <Card wide>
        <CardTitle>Кодекс корпоративного управления</CardTitle>
        <Link
          href={codeHref}
          className="mt-4 flex items-center justify-between gap-4 rounded-[16px] border border-[#E6E8EC] px-6 py-6 transition-colors hover:border-[#2D6EE3]/40"
        >
          <span>
            <span className="block text-2xl font-semibold leading-8 text-[#110C30]">
              Следование Кодексу корпоративного управления
            </span>
            <span className="mt-1 block text-sm leading-5 text-[#636678]">
              Как банк соблюдает рекомендации Кодекса — отдельная страница раздела.
            </span>
          </span>
          <span aria-hidden className="text-2xl leading-8 text-[#2D6EE3]">
            →
          </span>
        </Link>
      </Card>
    </>
  );
}

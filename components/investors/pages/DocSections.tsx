"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { PageDoc as InvDoc, InvestorsPageTexts } from "@/types/pages";
import { Card, CardLead, CardTitle, DocCard, EmptyNote } from "../ui";

/** Two-column grid of PDF cards; an odd last card is a little wider (as in the Figma frames). */
export function DocGrid({ docs }: { docs: InvDoc[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-3 gap-y-4 md:grid-cols-2">
      {docs.map((d, i) => (
        <DocCard
          key={d.id}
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
export function SecuritiesPage({ docs, t }: { docs: InvDoc[]; t: InvestorsPageTexts["securities"] }) {
  return (
    <>
      <Card wide>
        <CardTitle>{t.sharesTitle}</CardTitle>
        <CardLead>{t.sharesLead}</CardLead>
        <div className="mt-4">
          <DocGrid docs={docs} />
        </div>
      </Card>
      <Card wide>
        <CardTitle>{t.bondsTitle}</CardTitle>
        <EmptyNote title={t.emptyTitle} className="mt-4">
          {t.bondsEmpty}
        </EmptyNote>
      </Card>
      <Card wide>
        <CardTitle>{t.certificatesTitle}</CardTitle>
        <EmptyNote title={t.emptyTitle} className="mt-4">
          {t.certificatesEmpty}
        </EmptyNote>
      </Card>
    </>
  );
}

export function CorporateDocsPage({
  docs,
  codeHref,
  t,
}: {
  docs: InvDoc[];
  codeHref: string;
  t: InvestorsPageTexts["corporateDocs"];
}): ReactNode {
  return (
    <>
      <Card wide>
        <CardTitle>{t.title}</CardTitle>
        <CardLead>{t.lead}</CardLead>
        <div className="mt-4">
          <DocGrid docs={docs} />
        </div>
      </Card>
      <Card wide>
        <CardTitle>{t.codeTitle}</CardTitle>
        <Link
          href={codeHref}
          className="mt-4 flex items-center justify-between gap-4 rounded-[16px] border border-[#E6E8EC] px-6 py-6 transition-colors hover:border-[#2D6EE3]/40"
        >
          <span>
            <span className="block text-2xl font-semibold leading-8 text-[#110C30]">{t.codeLinkTitle}</span>
            <span className="mt-1 block text-sm leading-5 text-[#636678]">{t.codeLinkText}</span>
          </span>
          <span aria-hidden className="text-2xl leading-8 text-[#2D6EE3]">
            →
          </span>
        </Link>
      </Card>
    </>
  );
}

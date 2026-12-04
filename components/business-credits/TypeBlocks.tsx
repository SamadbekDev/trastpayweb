import Link from "next/link";
import Image from "@/components/ui/SkeletonImage";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileDown,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { BcButton, BcContainer, BcH2, BcLead, BcSection, cx } from "./ui";

/**
 * Blocks shared by the product pages (types 1–6). Measured from the 1440px Figma frames;
 * every page is a composition of these plus one block that is specific to its type.
 */

export function BcHead({
  title,
  lead,
}: {
  title: string;
  lead?: string;
}) {
  return (
    <>
      <BcH2>{title}</BcH2>
      {lead ? <BcLead>{lead}</BcLead> : null}
    </>
  );
}

/* ───────────── Feature cards (icon + title + text) ───────────── */

export interface BcFeature {
  icon: LucideIcon;
  title: string;
  text: string;
}

export function BcFeatureCards({
  items,
  cols = 4,
  className,
  compact = false,
}: {
  items: readonly BcFeature[];
  cols?: 3 | 4;
  className?: string;
  /** Wide 3-column cards of the project-finance page (single-line text, 177px). */
  compact?: boolean;
}) {
  return (
    <div
      className={cx(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5",
        cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        compact && "lg:!gap-y-[33px]",
        className
      )}
    >
      {items.map(({ icon: Icon, title, text }) => (
        <article
          key={title}
          className={cx(
            "flex flex-col rounded-3xl bg-[#F3F4F7] px-6",
            compact ? "min-h-[177px] pb-6 pt-6" : "min-h-[201px] pb-7 pt-7"
          )}
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#2966F2]">
            <Icon size={24} strokeWidth={1.75} />
          </span>
          <h3 className="mt-3.5 text-[18px] font-semibold leading-6 text-[#0F0F17]">{title}</h3>
          <p
            className={cx(
              "text-[#6B7280]",
              compact
                ? "mt-2.5 text-[14px] leading-5"
                : "mt-[13px] max-w-[260px] text-[15px] leading-[23px]"
            )}
          >
            {text}
          </p>
        </article>
      ))}
    </div>
  );
}

/* ───────────── Two check lists («Кто может получить») ───────────── */

export function BcCheckList({
  title,
  items,
}: {
  title: string;
  items: readonly string[];
}) {
  return (
    <article className="rounded-3xl bg-[#F3F4F7] px-8 pb-8 pt-8">
      <h3 className="text-[20px] font-bold leading-6 text-[#0F0F17]">{title}</h3>
      <ul className="mt-[14px] flex flex-col gap-4">
        {items.map((t) => (
          <li key={t} className="flex items-center gap-3 text-[16px] leading-6 text-[#374151]">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E3ECFB] text-[#2966F2]">
              <Check size={14} strokeWidth={2.5} />
            </span>
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function BcCheckLists({
  left,
  right,
}: {
  left: { title: string; items: readonly string[] };
  right: { title: string; items: readonly string[] };
}) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <BcCheckList {...left} />
      <BcCheckList {...right} />
    </div>
  );
}

/* ───────────── «Как получить» — blue banner + numbered steps ───────────── */

export interface BcHowStep {
  title: string;
  text: string;
  link: { label: string; href: string };
}

export function BcHowTo({
  title,
  text,
  cta,
  image,
  steps,
  className,
}: {
  title: string;
  text: string;
  cta: { label: string; href: string };
  image: string;
  steps: readonly BcHowStep[];
  className?: string;
}) {
  return (
    <section className={cx("pt-12 lg:pt-[65px]", className)}>
      <BcContainer className="lg:!px-[100px]">
        <div className="relative">
          <div className="relative overflow-hidden rounded-[32px] bg-[#004B7C] px-6 pb-24 pt-8 text-white lg:h-[320px] lg:px-8 lg:pb-0 lg:pt-10">
            <h2 className="max-w-[560px] whitespace-pre-line text-[30px] font-bold leading-[38px] lg:text-[40px] lg:leading-[56px]">
              {title}
            </h2>
            <p className="mt-2 text-[18px] leading-[26px] lg:text-[22px] lg:leading-[30px]">{text}</p>
            <Link
              href={cta.href}
              className="mt-5 inline-flex h-12 items-center justify-center rounded-xl bg-white px-6 text-[15px] font-semibold leading-5 text-[#004B7C] transition-colors hover:bg-[#EEF6FC]"
            >
              {cta.label}
            </Link>
            {image ? (
              <div className="pointer-events-none absolute right-0 top-0 hidden h-[288px] w-[400px] lg:block">
                <Image src={image} alt="" fill unoptimized sizes="400px" className="object-cover" />
              </div>
            ) : null}
          </div>
          <div className="relative -mt-8 rounded-[32px] bg-white px-4 pb-8 pt-12 shadow-[0_8px_32px_rgba(18,59,120,0.12)] lg:px-8 lg:pb-[60px] lg:pt-[76px]">
            <ol className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="relative flex min-h-[160px] flex-col rounded-[28px] bg-[#F3F5F9] pb-6 pl-8 pr-4 pt-[46px]"
                >
                  <span className="absolute -top-7 left-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#004B7C] text-[24px] leading-none text-white">
                    {i + 1}
                  </span>
                  <h3 className="text-[16px] font-semibold leading-5 text-[#1F2937]">{s.title}</h3>
                  <p className="mt-2 text-[13px] leading-[15px] text-[#6B7280]">{s.text}</p>
                  <Link
                    href={s.link.href}
                    className="mt-3 inline-flex min-h-11 items-center gap-1.5 self-start text-[13px] leading-4 text-[#2966F2] hover:underline lg:min-h-0"
                  >
                    {s.link.label}
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] border border-[#2966F2]">
                      <ArrowUpRight size={11} strokeWidth={2} />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </BcContainer>
    </section>
  );
}

/* ───────────── «Ставки и условия» ───────────── */

export interface BcRatesTable {
  title: string;
  caption: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
  note: string;
}

export function BcRates({
  title,
  lead,
  table,
  notice,
  documents,
  className,
}: {
  className?: string;
  title: string;
  lead: string;
  table: BcRatesTable;
  notice: string;
  documents: { title: string; items: readonly { title: string; hint: string; href?: string }[] };
}) {
  return (
    <BcSection className={className ?? "lg:!pt-[108px]"}>
      <BcHead title={title} lead={lead} />
      <div className="mt-6 lg:mt-[30px]">
        <article className="overflow-x-auto rounded-3xl bg-[#F3F4F7] px-8 pb-[30px] pt-[35px]">
          <h3 className="text-[20px] font-bold leading-6 text-[#0F0F17]">{table.title}</h3>
          <p className="mt-6 text-[14px] leading-5 text-[#6B7280]">{table.caption}</p>
          <table className="mt-[33px] w-full min-w-[640px] table-fixed border-collapse text-left [&_tbody_tr:last-child]:border-b">
            <colgroup>
              {table.columns.map((c, i) => (
                <col key={c} className={i < table.columns.length - 1 ? "w-[25.3%]" : undefined} />
              ))}
            </colgroup>
            <thead>
              <tr>
                {table.columns.map((c) => (
                  <th key={c} className="pb-[15px] text-[13px] font-normal leading-4 text-[#6B7280]">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r) => (
                <tr key={r.join("|")} className="border-t border-[#E3E6EC]">
                  {r.map((cell, i) => (
                    <td
                      key={i}
                      className={cx(
                        "py-[15px] pr-4 align-middle",
                        i === 0
                          ? "text-[14px] leading-6 text-[#0F0F17]"
                          : "text-[20px] font-semibold leading-6 text-[#0F0F17]"
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="pt-5 text-[13px] leading-5 text-[#8A92A0]">{table.note}</p>
        </article>

        <p className="mt-8 rounded-2xl bg-[#FEEFE0] px-6 py-[22px] text-[16px] leading-5 text-[#0F0F17]">
          {notice}
        </p>

        <article className="mt-8 rounded-3xl bg-[#F3F4F7] px-8 pb-8 pt-8">
          <h3 className="text-[24px] font-bold leading-7 text-[#0F0F17]">{documents.title}</h3>
          <ul className="mt-[23px] flex flex-col gap-3">
            {documents.items.map((d) => (
              <li key={d.title} className="flex items-center gap-4 rounded-2xl bg-white px-6 py-5">
                <FileDown size={26} strokeWidth={1.5} className="shrink-0 text-[#2966F2]" />
                <div>
                  <div className="text-[15px] font-semibold leading-5 text-[#0F0F17]">{d.title}</div>
                  {d.href ? (
                    <Link href={d.href} className="text-[13px] leading-4 text-[#2966F2] hover:underline">
                      {d.hint}
                    </Link>
                  ) : (
                    <div className="text-[13px] leading-4 text-[#2966F2]">{d.hint}</div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </BcSection>
  );
}

/** Small utility: a section that stacks a head and a body block. */
export function BcBlock({
  title,
  lead,
  children,
  className,
  id,
}: {
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <BcSection id={id} className={className}>
      <BcHead title={title} lead={lead} />
      <div className={cx("mt-6", lead ? "lg:mt-[31px]" : "lg:mt-[30px]")}>{children}</div>
    </BcSection>
  );
}

export { ArrowRight, BcButton };

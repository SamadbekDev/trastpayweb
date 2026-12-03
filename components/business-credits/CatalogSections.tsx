"use client";

import Link from "next/link";
import Image from "@/components/ui/SkeletonImage";
import { Check } from "lucide-react";
import { usePageSection } from "@/components/content/PageSectionData";
import { CatalogLeadForm } from "./BcInteractive";
import {
  BcButton,
  BcChip,
  BcContainer,
  BcH2,
  BcIconTile,
  BcLead,
  BcMoreLink,
  BcSection,
  cx,
} from "./ui";

/* ───────────── Popular credits (2 + 3 cards with artwork) ───────────── */

export function CatalogPopular() {
  const bc = usePageSection("business").credits;
  return (
    <BcSection className="lg:!pt-16">
      <BcH2>Популярные кредиты для бизнеса</BcH2>
      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:mt-[30px] lg:grid-cols-6 lg:gap-y-8">
        {bc.popular.map((c, i) => {
          const wide = i < 2;
          return (
            <article
              key={c.id}
              className={cx(
                "flex flex-col overflow-hidden rounded-3xl bg-[#EEF2F8]",
                wide ? "lg:col-span-3" : "lg:col-span-2",
                i === 4 && "sm:col-span-2"
              )}
            >
              <div className="flex flex-col items-center px-5 pb-3 pt-10 text-center lg:px-6 lg:pt-12">
                <h3 className="text-[26px] font-bold leading-[32px] text-[#0F0F17] lg:text-[32px] lg:leading-[38px]">
                  {c.title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-[#374151] lg:whitespace-pre-line lg:text-[16px] lg:leading-[26px]">
                  {c.text}
                </p>
                <BcButton
                  href={c.href}
                  variant="white"
                  className="mt-3 !px-[30px] !text-[15px]"
                >
                  Подробнее
                </BcButton>
              </div>
              <div
                className={cx(
                  "relative h-[220px]",
                  wide ? "lg:h-[258px]" : "lg:h-[218px]"
                )}
              >
                <Image
                  src={c.image}
                  alt=""
                  fill
                  unoptimized
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 628px"
                  className="object-cover"
                />
              </div>
            </article>
          );
        })}
      </div>
    </BcSection>
  );
}

/* ───────────── All credits by task ───────────── */

export function CatalogGroups() {
  const bc = usePageSection("business").credits;
  return (
    <BcSection id="programs">
      <BcH2>Все кредиты по задачам</BcH2>
      <BcLead>Выберите группу — внутри собраны программы с ключевыми условиями.</BcLead>
      <div className="mt-8 flex flex-col gap-8">
        {bc.groups.map((g) => (
          <div key={g.id} id={`group-${g.id}`} className="scroll-mt-24">
            <div className="flex items-center gap-3.5">
              <BcIconTile icon={g.icon} size={40} tone="soft" />
              <h3 className="text-[24px] font-bold leading-8 text-[#0F0F17]">{g.title}</h3>
              <span className="inline-flex h-[34px] min-w-[36px] items-center justify-center rounded-full bg-[#F1F3F7] px-3 text-[14px] font-medium text-[#6B7280]">
                {g.programs.length}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-4">
              {g.programs.map((p, i) => {
                // a short last row (2 cards) uses the wider 432px cards from the frame
                const total = g.programs.length;
                const lastRow = total % 3 === 2 && i >= total - 2;
                return (
                  <article
                    key={p.id}
                    className={cx(
                      "flex flex-col rounded-[20px] border border-[#E7EAF0] bg-white p-6",
                      "w-full md:w-[calc((100%-16px)/2)]",
                      lastRow
                        ? "lg:w-[calc((100%-32px)*0.3375)]"
                        : "lg:w-[calc((100%-32px)/3)]"
                    )}
                  >
                    <h4 className="text-[18px] font-semibold leading-6 text-[#0F0F17]">
                      {p.title}
                    </h4>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.chips.map((c) => (
                        <BcChip key={c.id}>{c.text}</BcChip>
                      ))}
                    </div>
                    <BcMoreLink href={p.href} className="mt-3" />
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </BcSection>
  );
}

/* ───────────── Transport banner + factoring / refinancing ───────────── */

export function CatalogHighlights() {
  const bc = usePageSection("business").credits;
  const t = bc.transport;
  return (
    <BcSection id="group-transport">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[668px_minmax(0,1fr)]">
        <article className="rounded-[32px] bg-[linear-gradient(135deg,#154184_0%,#0D2F57_100%)] p-6 text-white lg:p-10">
          <BcIconTile icon="truck" size={48} tone="navy" />
          <h3 className="mt-[17px] text-[28px] font-bold leading-[34px] lg:text-[32px] lg:leading-[38px]">
            {t.title}
          </h3>
          <p className="mt-5 max-w-[560px] text-[16px] leading-[26px] text-white/75">{t.text}</p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {t.stats.map((s) => (
              <div key={s.id} className="rounded-2xl bg-white/10 px-4 py-[17px]">
                <div className="text-[22px] font-bold leading-7 lg:text-[24px]">{s.value}</div>
                <div className="mt-0.5 text-[13px] leading-4 text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
          <BcButton href={t.cta.href} variant="white" className="mt-5">
            {t.cta.label}
          </BcButton>
        </article>

        <div className="flex flex-col gap-6">
          {bc.sideCards.map((c) => (
            <article
              key={c.id}
              className="flex flex-1 flex-col rounded-[32px] bg-[#F3F4F7] px-6 pb-5 pt-6 lg:px-8 lg:pb-4 lg:pt-8"
            >
              <Link href={c.href} className="flex items-center gap-3.5">
                <BcIconTile icon={c.icon} />
                <h3 className="text-[24px] font-bold leading-[30px] text-[#0F0F17]">
                  {c.title}
                </h3>
              </Link>
              <p className="mt-3.5 text-[16px] leading-6 text-[#6B7280]">{c.text}</p>
              <div className="mt-[15px] flex flex-wrap gap-2">
                {c.chips.map((chip) => (
                  <span
                    key={chip.id}
                    className="inline-flex h-8 items-center gap-2 rounded-full bg-white px-4 text-[14px] leading-5 text-[#374151]"
                  >
                    <Check size={14} strokeWidth={2.25} />
                    {chip.text}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </BcSection>
  );
}

/* ───────────── Lead block ───────────── */

export function CatalogLead() {
  const bc = usePageSection("business").credits;
  return (
    <BcSection id="lead">
      <div className="grid grid-cols-1 items-center gap-8 rounded-[32px] bg-[#EEF2F8] px-5 py-8 lg:grid-cols-[minmax(0,1fr)_480px] lg:gap-10 lg:px-14 lg:py-12">
        <div>
          <h2 className="max-w-[560px] text-[30px] font-bold leading-[36px] text-[#0F0F17] lg:text-[40px] lg:leading-[41px]">
            {bc.lead.title}
          </h2>
          <p className="mt-3 max-w-[640px] text-[16px] leading-6 text-[#6B7280] lg:text-[18px] lg:leading-[26px]">
            {bc.lead.text}
          </p>
        </div>
        <CatalogLeadForm />
      </div>
    </BcSection>
  );
}

/* ───────────── Trastbank Business app banner ───────────── */

export function BcAppBanner() {
  const bc = usePageSection("business").credits;
  const b = bc.appBanner;
  return (
    <section className="bg-white pb-[58px] pt-10">
      <BcContainer className="lg:!px-[120px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-[#BA8235] lg:h-[400px] lg:grid-cols-[620px_minmax(0,1fr)]">
          <div className="relative h-[220px] lg:h-full">
            <Image
              src={b.image}
              alt=""
              fill
              unoptimized
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 620px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-8 text-white lg:px-10 lg:py-0">
            <h2 className="text-[40px] font-bold leading-[44px] lg:text-[56px] lg:leading-[66px]">
              {b.title}
            </h2>
            <p className="mt-2 max-w-[460px] text-[20px] leading-[28px] lg:text-[24px] lg:leading-[29px]">
              {b.text}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-[44px]">
              <Link
                href={b.primary.href}
                className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-7 text-[16px] font-semibold leading-5 text-[#BA8235] transition-colors hover:bg-[#FFF7EB]"
              >
                {b.primary.label}
              </Link>
              <Link
                href={b.secondary.href}
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white px-7 text-[16px] font-semibold leading-5 text-white transition-colors hover:bg-white/10"
              >
                {b.secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </BcContainer>
    </section>
  );
}

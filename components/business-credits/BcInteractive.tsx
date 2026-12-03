"use client";

import { useId, useState } from "react";
import { ChevronDown, Info } from "lucide-react";
import { usePageSection } from "@/components/content/PageSectionData";
import { BcIconTile, cx } from "./ui";

/* ───────────── «Какая задача у бизнеса?» tiles ───────────── */

export function CatalogTaskTiles() {
  const tasks = usePageSection("business").credits.tasks;
  const [active, setActive] = useState(tasks[0]?.id ?? "");

  const pick = (id: string, group: string) => {
    setActive(id);
    document
      .getElementById(`group-${group}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
      {tasks.map((t) => {
        const on = t.id === active;
        return (
          <button
            key={t.id}
            type="button"
            aria-pressed={on}
            onClick={() => pick(t.id, t.group)}
            className={cx(
              "flex h-[140px] cursor-pointer flex-col justify-between rounded-[20px] p-5 text-left transition-colors",
              on
                ? "bg-[#123B78] text-white"
                : "bg-[#F3F4F7] text-[#0F0F17] hover:bg-[#E9ECF2]"
            )}
          >
            <BcIconTile icon={t.icon} tone={on ? "navy" : "light"} />
            <span className="text-[16px] font-semibold leading-[21px]">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ───────────── Lead form ───────────── */

export function CatalogLeadForm() {
  const lead = usePageSection("business").credits.lead;
  const [tab, setTab] = useState(0);
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const id = useId();

  const ready = company.trim().length > 1 && phone.replace(/\D/g, "").length >= 9;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) setSent(true);
      }}
      className="flex w-full flex-col gap-[14px] rounded-3xl bg-white p-5 shadow-[0_8px_32px_rgba(18,59,120,0.06)] lg:p-7"
    >
      <div
        role="tablist"
        className="grid h-[52px] grid-cols-2 gap-1 rounded-xl bg-[#F3F4F7] p-1 lg:h-[45px]"
      >
        {lead.tabs.map(({ id, text: label }, i) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === i}
            onClick={() => setTab(i)}
            className={cx(
              "h-full min-w-0 cursor-pointer rounded-lg px-1 text-[14px] font-medium leading-5 transition-colors",
              tab === i ? "bg-white text-[#0F0F17] shadow-sm" : "text-[#374151]"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <label htmlFor={`${id}-company`} className="sr-only">
        {lead.companyPlaceholder}
      </label>
      <input
        id={`${id}-company`}
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder={lead.companyPlaceholder}
        className="h-[50px] rounded-xl bg-[#F3F4F7] px-4 text-[16px] text-[#0F0F17] outline-none placeholder:text-[#8A92A0] focus:ring-2 focus:ring-[#2966F2]/30"
      />
      <label htmlFor={`${id}-phone`} className="sr-only">
        {lead.phoneLabel}
      </label>
      <input
        id={`${id}-phone`}
        type="tel"
        inputMode="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder={`${lead.phoneLabel}  ${lead.phonePlaceholder}`}
        className="h-[50px] rounded-xl bg-[#F3F4F7] px-4 text-[16px] text-[#0F0F17] outline-none placeholder:text-[#8A92A0] focus:ring-2 focus:ring-[#2966F2]/30"
      />
      <button
        type="submit"
        disabled={!ready || sent}
        className="h-[51px] cursor-pointer rounded-xl bg-[#2966F2] text-[16px] font-semibold text-white transition-colors hover:bg-[#1F55D6] disabled:cursor-default disabled:opacity-70"
      >
        {sent ? "Заявка принята" : lead.submit}
      </button>
      <p className="-mt-1 text-[12px] leading-4 text-[#8A92A0]">{lead.consent}</p>
    </form>
  );
}

/* ───────────── FAQ accordion ───────────── */

export interface BcFaqItem {
  q: string;
  a?: string;
}

const FALLBACK_ANSWER =
  "Подробности подскажет менеджер банка: оставьте заявку, и мы перезвоним и подберём программу.";

export function BcFaqList({ items }: { items: readonly BcFaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="flex flex-col gap-3 lg:gap-4">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={it.q} className="rounded-2xl bg-white shadow-[0_1px_8px_rgba(18,59,120,0.04)]">
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(on ? null : i)}
              className="flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-3 text-left lg:min-h-[84px] lg:px-8"
            >
              <span className="text-[17px] leading-6 text-[#2F3441] lg:text-[22px] lg:leading-[30px]">
                {it.q}
              </span>
              <ChevronDown
                size={22}
                strokeWidth={2}
                className={cx(
                  "shrink-0 text-[#4B5563] transition-transform",
                  on && "rotate-180"
                )}
              />
            </button>
            {on ? (
              <p className="px-5 pb-5 text-[16px] leading-6 text-[#6B7280] lg:px-8 lg:pb-6">
                {it.a ?? FALLBACK_ANSWER}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

/* ───────────── Type 4 · "the bigger the down payment, the lower the rate" ───────────── */

export interface BcDownPaymentTab {
  label: string;
  values: readonly { label: string; value: string }[];
}

export function BcDownPayment({
  tabs,
  initial,
  note,
}: {
  tabs: readonly BcDownPaymentTab[];
  initial: number;
  note: string;
}) {
  const [active, setActive] = useState(initial);
  return (
    <div className="rounded-[32px] bg-[#EEF2F8] p-5 lg:p-10">
      <div role="tablist" className="inline-flex max-w-full flex-wrap gap-1 rounded-2xl bg-white p-1.5">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={cx(
              "h-11 cursor-pointer rounded-xl px-5 text-[15px] font-medium leading-5 transition-colors lg:h-[42px]",
              active === i ? "bg-[#123B78] text-white" : "text-[#2F3441] hover:bg-[#F3F4F7]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
        {tabs[active].values.map((v) => (
          <div key={v.label} className="rounded-3xl bg-white px-6 py-[29px]">
            <div className="text-[14px] leading-5 text-[#8A92A0]">{v.label}</div>
            <div className="mt-1 text-[36px] font-bold leading-[44px] text-[#123B78]">{v.value}</div>
          </div>
        ))}
      </div>
      <p className="mt-6 flex items-start gap-2.5 text-[14px] leading-5 text-[#6B7280]">
        <Info size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" />
        {note}
      </p>
    </div>
  );
}

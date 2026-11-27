import {
  ArrowLeft,
  ArrowRight,
  Bus,
  Car,
  Check,
  Landmark,
  Store,
  Truck,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "./ui";

/**
 * Blocks specific to a page type (the "Главный блок" column of the Figma legend).
 * Type 1 (limit scale) lives in BcLimitScale, type 4's interactive down-payment block in BcInteractive.
 */

/* ───────────── Type 2 · financing structure + project path ───────────── */

export function BcFinanceStructure({
  bank,
  own,
  facts,
}: {
  bank: { value: string; label: string };
  own: { value: string; label: string };
  facts: readonly { value: string; label: string }[];
}) {
  return (
    <div className="rounded-[32px] bg-[#EEF2F8] p-5 lg:p-10">
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-[785px_minmax(0,1fr)] lg:gap-[5px]">
        <div className="rounded-2xl bg-[#123B78] px-6 py-5 text-white lg:h-[108px]">
          <div className="text-[30px] font-bold leading-9">{bank.value}</div>
          <div className="mt-1 text-[14px] leading-5 text-white/80">{bank.label}</div>
        </div>
        <div className="rounded-2xl bg-white px-6 py-5 lg:h-[108px]">
          <div className="text-[30px] font-bold leading-9 text-[#123B78]">{own.value}</div>
          <div className="mt-1 text-[14px] leading-5 text-[#6B7280]">{own.label}</div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="rounded-2xl bg-white px-5 py-5">
            <div className="text-[24px] font-bold leading-8 text-[#0F0F17]">{f.value}</div>
            <div className="mt-1 text-[13px] leading-4 text-[#6B7280]">{f.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BcStepper({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={s} className="relative pr-6">
            <div className="flex items-center">
              <span
                className={cx(
                  "relative z-10 inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full text-[16px] font-bold leading-none text-white",
                  last ? "bg-[#2966F2]" : "bg-[#123B78]"
                )}
              >
                {i + 1}
              </span>
              {!last ? (
                <span aria-hidden className="hidden h-0.5 flex-1 bg-[#C8D3E6] lg:block" />
              ) : null}
            </div>
            <p className="mt-3 max-w-[150px] text-[14px] font-semibold leading-5 text-[#0F0F17]">
              {s}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

/* ───────────── Type 3 · what the loan is for + compensation timeline ───────────── */

export function BcInfoCards({
  items,
  tint = "green",
}: {
  items: readonly { icon: LucideIcon; title: string; text: string }[];
  tint?: "green" | "blue";
}) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
      {items.map(({ icon: Icon, title, text }) => (
        <article key={title} className="flex items-start gap-5 rounded-[32px] bg-[#F3F4F7] p-6 lg:px-8 lg:py-8">
          <span
            className={cx(
              "inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
              tint === "green" ? "bg-[#DCEEE7] text-[#0F7B5F]" : "bg-[#E3ECFB] text-[#2966F2]"
            )}
          >
            <Icon size={26} strokeWidth={1.75} />
          </span>
          <div>
            <h3 className="text-[22px] font-bold leading-7 text-[#0F0F17]">{title}</h3>
            <p className="mt-1.5 text-[16px] leading-6 text-[#6B7280]">{text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function BcCompensation({
  years,
  notes,
}: {
  years: readonly { title: string; text: string; solid: boolean }[];
  notes: readonly { title: string; text: string }[];
}) {
  return (
    <div className="rounded-[32px] bg-[#E4F3EE] p-5 lg:p-10">
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {years.map((y) => (
          <li
            key={y.title}
            className={cx(
              "flex min-h-[123px] flex-col rounded-2xl px-5 py-[22px]",
              y.solid
                ? "bg-[#0F7B5F] text-white"
                : "border-2 border-dashed border-[#0F7B5F] bg-white text-[#0F0F17]"
            )}
          >
            <span className={cx("text-[22px] font-bold leading-7", !y.solid && "text-[#0F7B5F]")}>
              {y.title}
            </span>
            <span className={cx("mt-1 text-[14px] leading-5", y.solid ? "text-white/80" : "text-[#374151]")}>
              {y.text}
            </span>
          </li>
        ))}
      </ol>
      <dl className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
        {notes.map((n) => (
          <div key={n.title}>
            <dt className="text-[15px] font-bold leading-6 text-[#0F0F17]">{n.title}</dt>
            <dd className="mt-0.5 max-w-[320px] text-[14px] leading-5 text-[#6B7280]">{n.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ───────────── Type 5 · factoring scheme, open/closed, exclusions ───────────── */

function SchemeBadge({ n }: { n: number }) {
  return (
    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9A6B1F] text-[13px] font-bold leading-none text-white">
      {n}
    </span>
  );
}

function SchemePill({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-[45px] items-center justify-center gap-2 rounded-xl bg-white px-4 text-[14px] font-medium leading-5 text-[#0F0F17]">
      {children}
    </div>
  );
}

function SchemeActor({
  icon: Icon,
  title,
  sub,
  dark,
}: {
  icon: LucideIcon;
  title: string;
  sub: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cx(
        "flex min-h-[179px] flex-col items-center justify-center rounded-3xl px-4 text-center",
        dark ? "bg-[#123B78] text-white" : "bg-white text-[#0F0F17]"
      )}
    >
      <span
        className={cx(
          "inline-flex h-12 w-12 items-center justify-center rounded-xl",
          dark ? "bg-[#2A5596] text-white" : "bg-[#F4EEE4] text-[#9A6B1F]"
        )}
      >
        <Icon size={24} strokeWidth={1.75} />
      </span>
      <div className="mt-3 text-[20px] font-bold leading-6">{title}</div>
      <div className={cx("mt-1 text-[14px] leading-5", dark ? "text-white/70" : "text-[#8A92A0]")}>{sub}</div>
    </div>
  );
}

export function BcFactoringScheme({
  supply,
  assign,
  pay,
  deadline,
}: {
  supply: string;
  assign: string;
  pay: string;
  deadline: string;
}) {
  return (
    <div className="rounded-[32px] bg-[#F4EEE4] p-5 lg:p-10">
      <div className="flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-center text-[15px] font-semibold leading-5 text-[#0F0F17]">
        <SchemeBadge n={1} />
        <Truck size={18} strokeWidth={1.75} className="shrink-0 text-[#9A6B1F]" />
        {supply}
      </div>
      <div className="mt-4 grid grid-cols-1 items-center gap-4 lg:mt-[26px] lg:grid-cols-[220px_minmax(0,1fr)_220px_minmax(0,1fr)_220px]">
        <SchemeActor icon={Store} title="Продавец" sub="Ваша компания" />
        <div className="flex flex-col gap-2.5">
          <SchemePill>
            <SchemeBadge n={2} />
            {assign}
            <ArrowRight size={16} strokeWidth={2} className="text-[#9A6B1F]" />
          </SchemePill>
          <SchemePill>
            <ArrowLeft size={16} strokeWidth={2} className="text-[#9A6B1F]" />
            <SchemeBadge n={3} />
            {pay}
          </SchemePill>
        </div>
        <SchemeActor icon={Landmark} title="Трастбанк" sub="Фактор" dark />
        <div>
          <SchemePill>
            <ArrowLeft size={16} strokeWidth={2} className="text-[#9A6B1F]" />
            <SchemeBadge n={4} />
            {deadline}
          </SchemePill>
        </div>
        <SchemeActor icon={User} title="Покупатель" sub="Ваш клиент" />
      </div>
    </div>
  );
}

export function BcOpenClosed({
  items,
}: {
  items: readonly { icon: LucideIcon; title: string; text: string; chip: string }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
      {items.map(({ icon: Icon, title, text, chip }) => (
        <article key={title} className="rounded-[32px] bg-[#F3F4F7] px-6 pb-6 pt-6 lg:px-8 lg:pb-[31px] lg:pt-[31px]">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#9A6B1F]">
            <Icon size={24} strokeWidth={1.75} />
          </span>
          <h3 className="mt-[19px] text-[22px] font-bold leading-7 text-[#0F0F17]">{title}</h3>
          <p className="mt-3 text-[16px] leading-6 text-[#6B7280]">{text}</p>
          <span className="mt-[15px] inline-flex min-h-[33px] items-center gap-2 rounded-full bg-white px-4 py-1 text-[14px] leading-5 text-[#374151]">
            <Check size={14} strokeWidth={2.25} className="shrink-0" />
            {chip}
          </span>
        </article>
      ))}
    </div>
  );
}

export function BcCrossList({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-4 rounded-3xl bg-[#F3F4F7] px-8 py-8 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-3">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-3 text-[16px] leading-6 text-[#374151]">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDE8E8] text-[#E5484D]">
            <X size={13} strokeWidth={3} />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

/* ───────────── Type 6 · before / after, rate stairs ───────────── */

export function BcBeforeAfter({
  before,
  after,
}: {
  before: { tag: string; title: string; rows: readonly string[] };
  after: { tag: string; title: string; rows: readonly (readonly [string, string])[] };
}) {
  return (
    <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] lg:gap-[20px]">
      <article className="rounded-[32px] bg-[#F3F4F7] p-6 lg:px-8 lg:pb-[31px] lg:pt-9">
        <span className="inline-flex h-[30px] items-center rounded-full bg-white px-3.5 text-[13px] font-medium text-[#6B7280]">
          {before.tag}
        </span>
        <h3 className="mt-4 text-[22px] font-bold leading-7 text-[#0F0F17]">{before.title}</h3>
        <ul className="mt-4 flex flex-col gap-[15px]">
          {before.rows.map((r) => (
            <li key={r} className="flex h-[47px] items-center justify-between rounded-xl bg-white px-4 text-[15px] leading-5 text-[#6B7280]">
              {r}
              <span className="text-[#8A92A0]">—</span>
            </li>
          ))}
        </ul>
      </article>
      <span className="mx-auto inline-flex h-12 w-12 rotate-90 items-center justify-center rounded-full bg-[#2966F2] text-white lg:rotate-0">
        <ArrowRight size={22} strokeWidth={2} />
      </span>
      <article className="rounded-[32px] bg-[#123B78] p-6 text-white lg:px-8 lg:pb-[31px] lg:pt-9">
        <span className="inline-flex h-[30px] items-center rounded-full bg-[#2966F2] px-3.5 text-[13px] font-medium text-white">
          {after.tag}
        </span>
        <h3 className="mt-4 text-[22px] font-bold leading-7">{after.title}</h3>
        <ul className="mt-4 flex flex-col gap-[15px]">
          {after.rows.map(([k, v]) => (
            <li key={k} className="flex h-[47px] items-center justify-between gap-3 rounded-xl bg-white/10 px-4 text-[15px] leading-5">
              <span className="text-white/70">{k}</span>
              <span className="font-semibold">{v}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

export function BcRateStairs({
  items,
}: {
  items: readonly { rate: string; label: string; revenue: string; bar: string; height: number }[];
}) {
  return (
    <div className="rounded-[32px] bg-[#EEF2F8] p-5 lg:p-10">
      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-3">
        {items.map((it) => (
          <div key={it.rate} className="flex flex-col gap-3">
            <div
              className="rounded-2xl px-5 pt-4 text-white lg:px-4"
              style={{ background: it.bar, minHeight: it.height }}
            >
              <div className="text-[30px] font-bold leading-9">{it.rate}</div>
              <div className="mt-0.5 text-[13px] leading-4 text-white/75">{it.label}</div>
            </div>
            <p className="text-[13px] leading-4 text-[#6B7280]">
              Выручка в месяц <b className="ml-1 font-bold text-[#0F0F17]">{it.revenue}</b>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────── Type 4 · programmes by vehicle type ───────────── */

const VEHICLE_ICONS = { car: Car, truck: Truck, bus: Bus } as const;

export interface BcProgram {
  title: string;
  tag: string;
  items: readonly {
    icon: keyof typeof VEHICLE_ICONS;
    category: string;
    title: string;
    text: string;
  }[];
}

export function BcTransportPrograms({ programs }: { programs: readonly BcProgram[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
      {programs.map((pr) => (
        <article key={pr.title} className="rounded-[32px] bg-[#F3F4F7] p-5 lg:p-8 lg:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[24px] font-bold leading-8 text-[#0F0F17]">{pr.title}</h3>
            <span className="inline-flex h-8 items-center rounded-full bg-white px-3.5 text-[13px] font-medium leading-4 text-[#123B78]">
              {pr.tag}
            </span>
          </div>
          <div className="mt-[18px] grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2">
            {pr.items.map((it) => {
              const Icon = VEHICLE_ICONS[it.icon];
              return (
                <div key={it.title} className="min-h-[133px] rounded-[20px] bg-white px-4 py-4">
                  <div className="flex items-start justify-between">
                    <Icon size={26} strokeWidth={1.5} className="text-[#3B5B8A]" />
                    <span className="rounded-md bg-[#E3ECFB] px-2 py-0.5 text-[12px] font-bold leading-4 text-[#2966F2]">
                      {it.category}
                    </span>
                  </div>
                  <div className="mt-3 text-[17px] font-semibold leading-6 text-[#0F0F17]">{it.title}</div>
                  <div className="mt-1 text-[13px] leading-[18px] text-[#8A92A0]">{it.text}</div>
                </div>
              );
            })}
          </div>
        </article>
      ))}
    </div>
  );
}

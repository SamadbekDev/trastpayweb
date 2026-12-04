"use client";

import Link from "next/link";
import Image from "@/components/ui/SkeletonImage";
import { useId, useState } from "react";
import { cx } from "./ui";

export interface BcCalcTab {
  label: string;
  /** Longest term for this tab, in months. */
  maxMonths: number;
  grace: string;
  rate: string;
}

export interface BcCalculatorProps {
  tabs: readonly BcCalcTab[];
  /** Largest amount in sum. */
  maxAmount: number;
  collateral: { label: string; value: string; hint: string };
  note: string;
  cta: { label: string; href: string };
  image: string;
  /** Texts that differ between products (loan amount vs. car price). */
  labels?: {
    amount: string;
    amountHint: string;
    summaryAmount: string;
  };
  className?: string;
}

const fmt = (n: number) => `${n.toLocaleString("ru-RU")} сум`;
const monthsWord = (n: number) => {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "месяц";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "месяца";
  return "месяцев";
};

/** Gold track + white pill thumb (Figma). The native range input is transparent on top of the track. */
function Slider({
  id,
  min,
  max,
  step,
  value,
  onChange,
}: {
  id: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
}) {
  const pct = ((value - min) / Math.max(1, max - min)) * 100;
  return (
    <div className="relative mt-[10px] h-[22px]">
      <span
        aria-hidden
        className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full"
        style={{ background: `linear-gradient(to right, #D8B27A ${pct}%, #E4E8F1 ${pct}%)` }}
      />
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="bc-range absolute inset-0 m-0 w-full cursor-pointer appearance-none outline-none"
      />
    </div>
  );
}

/**
 * Calculator on the dark photo band. At 1440px the frosted panel is part of the photo (as in the
 * frame); below that a CSS glass panel takes its place.
 */
export default function BcCalculator({
  tabs,
  maxAmount,
  collateral,
  note,
  cta,
  image,
  labels = { amount: "Сумма кредита", amountHint: "", summaryAmount: "Сумма кредита" },
  className,
}: BcCalculatorProps) {
  const id = useId();
  const [tab, setTab] = useState(0);
  const t = tabs[tab];
  const [amount, setAmount] = useState(maxAmount);
  const [months, setMonths] = useState(t.maxMonths);
  const term = Math.min(months, t.maxMonths);

  const pick = (i: number) => {
    setTab(i);
    setMonths(tabs[i].maxMonths);
  };

  return (
    <section className={cx("relative mt-12 overflow-hidden bg-black lg:mt-[68px]", className)}>
      {image ? (
        <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1440px] -translate-x-1/2 min-[1440px]:block">
          <Image src={image} alt="" fill unoptimized sizes="1440px" className="object-cover" />
        </div>
      ) : null}
      <div className="pointer-events-none absolute inset-0 min-[1440px]:hidden bg-[radial-gradient(60%_80%_at_80%_100%,#1E9BE8_0%,rgba(7,29,70,0.9)_55%,#04122B_100%)]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 py-10 md:px-8 lg:px-[92px] lg:py-[50px]">
        <div className="rounded-[32px] p-5 min-[1440px]:bg-transparent max-[1439px]:border max-[1439px]:border-white/20 max-[1439px]:bg-white/10 max-[1439px]:backdrop-blur-md lg:rounded-[48px] lg:px-10 lg:pb-[27px] lg:pt-[52px]">
          <div
            role="tablist"
            className="inline-flex h-[50px] w-full max-w-[460px] gap-0.5 rounded-xl bg-[#F1F3F7] p-[3px] lg:h-[45px]"
          >
            {tabs.map((x, i) => (
              <button
                key={x.label}
                type="button"
                role="tab"
                aria-selected={tab === i}
                onClick={() => pick(i)}
                className={cx(
                  "h-full min-w-0 flex-1 cursor-pointer rounded-[10px] px-1 text-[14px] leading-5 transition-colors",
                  tab === i ? "bg-[#D8B27A] text-white" : "text-[#4B5563]"
                )}
              >
                {x.label}
              </button>
            ))}
          </div>

          <div className="mt-[22px] grid grid-cols-1 gap-[26px] lg:grid-cols-[minmax(0,720px)_430px]">
            <div className="flex flex-col gap-4 lg:mt-[7px]">
              <div className="grid grid-cols-1 gap-6 rounded-3xl bg-white px-7 pb-[23px] pt-[23px] sm:grid-cols-2 lg:gap-[52px]">
                <div>
                  <label htmlFor={`${id}-sum`} className="block text-[14px] leading-5 text-[#8A92A0]">
                    {labels.amount}
                  </label>
                  <div className="mt-[9px] text-[24px] font-semibold leading-8 text-[#0F0F17]">
                    {fmt(amount)}
                  </div>
                  <Slider id={`${id}-sum`} min={0} max={maxAmount} step={maxAmount / 100} value={amount} onChange={setAmount} />
                  <div className="mt-[13px] text-right text-[14px] leading-5 text-[#8A92A0]">
                    {labels.amountHint || `до ${fmt(maxAmount)}`}
                  </div>
                </div>
                <div>
                  <label htmlFor={`${id}-term`} className="block text-[14px] leading-5 text-[#8A92A0]">
                    Срок кредита
                  </label>
                  <div className="mt-[9px] text-[24px] font-semibold leading-8 text-[#0F0F17]">
                    {term} {monthsWord(term)}
                  </div>
                  <Slider id={`${id}-term`} min={1} max={t.maxMonths} step={1} value={term} onChange={setMonths} />
                  <div className="mt-[13px] text-right text-[14px] leading-5 text-[#8A92A0]">
                    до {t.maxMonths} мес.
                  </div>
                </div>
              </div>
              <div className="rounded-3xl bg-white px-7 pb-8 pt-[23px] lg:min-h-[172px]">
                <div className="text-[14px] leading-5 text-[#8A92A0]">{collateral.label}</div>
                <div className="mt-[9px] text-[24px] font-semibold leading-8 text-[#0F0F17]">
                  {collateral.value}
                </div>
                <p className="mt-1.5 text-[15px] leading-6 text-[#6B7280]">{collateral.hint}</p>
              </div>
            </div>

            <aside className="rounded-3xl bg-[linear-gradient(160deg,#10407A_0%,#0B2A52_100%)] px-8 pb-6 pt-6 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)]">
              <div className="text-[14px] font-semibold leading-5 text-white/85">Предварительный расчёт</div>
              <div className="mt-3 text-[36px] font-bold leading-[44px]">Калькулятор</div>
              <dl className="mt-4 border-t border-white/20 pt-[14px] text-[14px] leading-5">
                {[
                  [labels.summaryAmount, fmt(amount)],
                  ["Льготный период", t.grace],
                  ["Ставка", t.rate],
                  ["Срок", `${term} ${monthsWord(term)}`],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-4 py-[4.5px]">
                    <dt className="text-white/70">{k}</dt>
                    <dd className="font-semibold text-[#FDEFD5]">{v}</dd>
                  </div>
                ))}
              </dl>
              <Link
                href={cta.href}
                className="mt-2.5 flex h-[51px] items-center justify-center rounded-xl bg-[#D8B27A] text-[16px] font-semibold text-white transition-colors hover:bg-[#CFA566]"
              >
                {cta.label}
              </Link>
              <p className="mt-3 text-[12px] leading-4 text-[#FDEFD5]/80">{note}</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

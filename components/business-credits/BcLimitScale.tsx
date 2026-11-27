import { ArrowRight } from "lucide-react";

/** Type 1 main block: the revolving limit — used / available bar and the three-step cycle. */
export default function BcLimitScale({
  label,
  total,
  used,
  available,
  usedShare,
  steps,
}: {
  label: string;
  total: string;
  used: string;
  available: string;
  /** Width of the "used" segment, in percent of the bar. */
  usedShare: number;
  steps: readonly { title: string; text: string }[];
}) {
  return (
    <article className="rounded-[32px] bg-[#EEF2F8] px-5 pb-8 pt-8 lg:px-10 lg:pb-10 lg:pt-[38px]">
      <div className="flex items-center justify-between gap-4">
        <span className="text-[16px] leading-6 text-[#6B7280]">{label}</span>
        <span className="text-[16px] font-bold leading-6 text-[#0F0F17]">{total}</span>
      </div>
      <div className="mt-[22px] flex h-16 overflow-hidden rounded-2xl bg-white">
        <div
          className="flex shrink-0 items-center bg-[#2966F2] px-5 text-[16px] font-semibold leading-6 text-white"
          style={{ width: `${usedShare}%` }}
        >
          {used}
        </div>
        <div className="flex items-center px-5 text-[16px] font-semibold leading-6 text-[#2966F2]">
          {available}
        </div>
      </div>
      <ol className="mt-7 grid grid-cols-1 items-center gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-0">
        {steps.map((s, i) => (
          <li key={s.title} className="contents">
            <div className="flex min-h-[116px] flex-col rounded-[20px] bg-white px-5 pb-5 pt-[22px]">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2966F2] text-[14px] font-bold leading-none text-white">
                  {i + 1}
                </span>
                <h3 className="text-[18px] font-semibold leading-6 text-[#0F0F17]">{s.title}</h3>
              </div>
              <p className="mt-2.5 max-w-[300px] text-[14px] leading-5 text-[#6B7280]">{s.text}</p>
            </div>
            {i < steps.length - 1 ? (
              <span className="hidden w-[60px] justify-center text-[#2966F2] lg:flex">
                <ArrowRight size={24} strokeWidth={1.5} />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </article>
  );
}

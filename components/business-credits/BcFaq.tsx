import Link from "next/link";
import { BcFaqList, type BcFaqItem } from "./BcInteractive";
import { cx } from "./ui";

/** «Частые вопросы» band: full-bleed #FAFAFA, 1176px column (Figma). */
export default function BcFaq({
  items,
  allHref = "/faq",
  className,
}: {
  items: readonly BcFaqItem[];
  allHref?: string;
  className?: string;
}) {
  return (
    <section className={cx("mt-12 bg-[#FAFAFA] pb-10 pt-12 lg:mt-14 lg:pb-12 lg:pt-16", className)}>
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8 lg:px-[132px]">
        <h2 className="text-[28px] font-bold leading-[34px] text-[#1A1A2E] lg:text-[40px] lg:leading-[48px]">
          Частые вопросы
        </h2>
        <div className="mt-6 lg:mt-9">
          <BcFaqList items={items} />
        </div>
        <Link
          href={allHref}
          className="mt-8 inline-flex h-14 items-center justify-center rounded-xl border border-[#AAB8E4] px-8 text-[16px] leading-5 text-[#2F3441] transition-colors hover:bg-white lg:mt-12"
        >
          Все вопросы
        </Link>
      </div>
    </section>
  );
}

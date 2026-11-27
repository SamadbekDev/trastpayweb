import Image from "@/components/ui/SkeletonImage";
import { BcButton, BcContainer, cx } from "./ui";

export type BcHeroTone = "blue" | "sand" | "green" | "cream" | "navy";

export interface BcHeroProps {
  tag: string;
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  stats: readonly { value: string; label: string }[];
  image: string;
  imageAlt?: string;
  /** Panel colour of the page type (Figma: blue / sand / green / cream / navy). */
  tone?: BcHeroTone;
  /** `catalog` — 606px panel with the 52px title; `page` — 494px panel with the 46px title. */
  size?: "catalog" | "page";
  imageClassName?: string;
}

const TONES: Record<
  BcHeroTone,
  { panel: string; tag: string; title: string; text: string; stat: string; label: string }
> = {
  blue: {
    panel: "bg-[#EEF2F8]",
    tag: "bg-white text-[#123B78]",
    title: "text-[#0F0F17]",
    text: "text-[#374151]",
    stat: "text-[#123B78]",
    label: "text-[#6B7280]",
  },
  sand: {
    panel: "bg-[#F1EEE8]",
    tag: "bg-white text-[#123B78]",
    title: "text-[#0F0F17]",
    text: "text-[#374151]",
    stat: "text-[#123B78]",
    label: "text-[#6B7280]",
  },
  green: {
    panel: "bg-[#E4F3EE]",
    tag: "bg-white text-[#0F7B5F]",
    title: "text-[#0F0F17]",
    text: "text-[#374151]",
    stat: "text-[#0F7B5F]",
    label: "text-[#6B7280]",
  },
  cream: {
    panel: "bg-[#F4EEE4]",
    tag: "bg-white text-[#9A6B1F]",
    title: "text-[#0F0F17]",
    text: "text-[#374151]",
    stat: "text-[#9A6B1F]",
    label: "text-[#6B7280]",
  },
  navy: {
    panel: "bg-[linear-gradient(100deg,#123B77_0%,#0D2F57_100%)]",
    tag: "bg-white/15 text-white",
    title: "text-white",
    text: "text-white/80",
    stat: "text-white",
    label: "text-white/60",
  },
};

/**
 * Hero panel (Figma: 1280×606 / 1280×494, radius 32, padding 64). The artwork is flush with the
 * right edge of the panel; on small screens it drops below the text.
 */
export default function BcHero({
  tag,
  title,
  text,
  primary,
  secondary,
  stats,
  image,
  imageAlt = "",
  tone = "blue",
  size = "page",
  imageClassName,
}: BcHeroProps) {
  const catalog = size === "catalog";
  const c = TONES[tone];
  return (
    <section className="pt-4 lg:pt-8">
      <BcContainer>
        <div
          className={cx(
            "relative overflow-hidden rounded-[24px] lg:rounded-[32px]",
            c.panel,
            catalog ? "lg:min-h-[606px]" : "lg:min-h-[494px]"
          )}
        >
          <div
            className={cx(
              "relative z-10 flex flex-col items-start px-5 pb-6 pt-8 lg:px-0 lg:pl-16",
              "lg:w-[720px]",
              catalog ? "lg:pb-16 lg:pt-16" : "lg:pb-14 lg:pt-14"
            )}
          >
            <span
              className={cx(
                "inline-flex h-[33px] items-center rounded-full px-3.5 text-[14px] font-medium leading-5",
                c.tag
              )}
            >
              {tag}
            </span>
            <h1
              className={cx(
                "mt-6 whitespace-pre-line font-bold",
                c.title,
                catalog
                  ? "text-[36px] leading-[40px] lg:text-[52px] lg:leading-[57px]"
                  : "text-[32px] leading-[36px] lg:text-[46px] lg:leading-[53px]"
              )}
            >
              {title}
            </h1>
            <p
              className={cx(
                "mt-4 text-[16px] leading-6 lg:text-[18px] lg:leading-[27px]",
                c.text,
                catalog ? "lg:mt-[17px]" : "lg:mt-[15px]"
              )}
            >
              {text}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 lg:mt-[19px]">
              <BcButton href={primary.href}>{primary.label}</BcButton>
              {secondary ? (
                <BcButton href={secondary.href} variant="white">
                  {secondary.label}
                </BcButton>
              ) : null}
            </div>
            <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 lg:mt-8">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dt className={cx("order-2 text-[13px] leading-4", c.label)}>{s.label}</dt>
                  <dd className={cx("order-1 text-[24px] font-bold leading-7", c.stat)}>
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className={cx(
              "relative mx-5 mb-5 h-[260px] overflow-hidden rounded-2xl sm:h-[340px] lg:absolute lg:right-0 lg:mx-0 lg:mb-0 lg:rounded-none",
              catalog
                ? "lg:top-16 lg:h-[482px] lg:w-[560px]"
                : "lg:top-[18px] lg:h-[460px] lg:w-[520px]",
              imageClassName
            )}
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </BcContainer>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "@/components/ui/SkeletonImage";
import Link from "next/link";
import { useTranslation } from "react-i18next";

import { OffersConfig, Language } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import { OFFER_CARD_FALLBACKS } from "@/utils/figmaAssets";
import { useHScroll } from "@/hooks/useHScroll";
import ScrollArrows from "@/components/ui/ScrollArrows";

/**
 * Horizontal inset of the section on desktop. Each page has its own column:
 * the home page sections (hero, news, calculators…) sit at 60px, the product
 * detail pages at 120px. Full class names so Tailwind can see them.
 */
const GUTTER = {
  home: "lg:px-[60px]",
  detail: "lg:px-[120px]",
} as const;

interface OffersCarouselProps {
  config?: OffersConfig;
  /** Which page column to align with; `detail` (120px) is the default. */
  gutter?: keyof typeof GUTTER;
}

/**
 * «Предложения для вас»: a horizontal strip on native scrolling (drag / swipe / wheel / arrows).
 */
export default function OffersCarousel({
  config,
  gutter = "detail",
}: OffersCarouselProps) {
  const { i18n } = useTranslation();
  const lang = (i18n.language?.split("-")[0].toLowerCase() as Language) || "ru";
  const strip = useHScroll<HTMLDivElement>();
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  if (!config?.slides?.length) return null;

  const title = getLocalizedText(config.title, lang);

  return (
    <section className="w-full bg-[#FAFAFA] py-8 lg:py-10">
      <div
        className={`mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 lg:gap-9 ${GUTTER[gutter]}`}
      >
        <div className="flex items-end justify-between gap-4">
          {title && (
            <h2 className="text-[28px] font-bold leading-[36px] text-[#1A1A2E] lg:text-[36px] lg:leading-[44px]">
              {title}
            </h2>
          )}
          {strip.overflow && (
            <ScrollArrows
              lang={lang}
              canPrev={strip.canPrev}
              canNext={strip.canNext}
              onPrev={strip.prev}
              onNext={strip.next}
            />
          )}
        </div>

        <div
          ref={strip.ref}
          className={`${strip.dragClassName} -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:gap-6 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden`}
        >
          {config.slides.map((slide, idx) => {
            const tag = getLocalizedText(slide.tag, lang);
            const slideTitle = getLocalizedText(slide.title, lang);
            const cta = getLocalizedText(slide.ctaText, lang);
            const fallbackImg =
              OFFER_CARD_FALLBACKS[idx % OFFER_CARD_FALLBACKS.length];
            const resolvedImg = slide.image?.trim()
              ? getMediaUrl(slide.image, fallbackImg)
              : fallbackImg;
            const imgSrc =
              failedSlides[slide.id] ||
              !resolvedImg ||
              resolvedImg.includes("placehold.co")
                ? fallbackImg
                : resolvedImg;

            return (
              <div
                key={slide.id}
                className="group relative flex h-[380px] w-[min(340px,85vw)] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl px-6 py-5 text-white"
              >
                <Image
                  src={imgSrc}
                  alt={slideTitle || ""}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 85vw, 340px"
                  unoptimized
                  onError={() => {
                    if (!failedSlides[slide.id]) {
                      setFailedSlides((prev) => ({ ...prev, [slide.id]: true }));
                    }
                  }}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-[rgba(0,0,0,0.16)]" />

                <div className="relative z-10 flex flex-col gap-1">
                  {tag && (
                    <p className="text-[16px] font-bold leading-[20px] text-white">
                      {tag}
                    </p>
                  )}
                  <h3 className="max-w-[312px] text-[20px] font-medium leading-[140%] text-white">
                    {slideTitle}
                  </h3>
                </div>

                {cta && (
                  <Link
                    href={slide.href || "#"}
                    className="relative z-10 mt-auto inline-flex h-11 w-fit items-center justify-center rounded-xl bg-white px-6 text-[14px] font-semibold leading-[17px] text-[#12122B]"
                  >
                    {cta}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

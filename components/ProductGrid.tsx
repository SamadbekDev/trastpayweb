"use client";

import { useState } from "react";
import Image from "@/components/ui/SkeletonImage";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ProductsConfig, Language } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import { productIconFallback } from "@/utils/figmaAssets";

interface ProductGridProps {
  config?: ProductsConfig;
}

export default function ProductGrid({ config }: ProductGridProps) {
  const { i18n } = useTranslation();
  const lang = (i18n.language?.split("-")[0].toLowerCase() as Language) || "ru";
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  if (!config?.items?.length) return null;

  const title = getLocalizedText(config.title, lang);

  return (
    <section className="w-full bg-[#FAFAFA]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-7 px-4 lg:px-[60px]">
        {title && (
          <h2 className="text-[28px] lg:text-[34px] font-bold leading-[41px] text-[#1A1A2E]">
            {title}
          </h2>
        )}

        <div className="flex flex-wrap content-center items-center gap-y-2">
          {config.items.map((item, idx) => {
            const label = getLocalizedText(item.label, lang);
            const fallbackIcon = productIconFallback(item.id, label, idx);
            const resolvedIcon = item.icon?.trim()
              ? getMediaUrl(item.icon, fallbackIcon)
              : fallbackIcon;
            const src =
              failedIds[item.id] ||
              !resolvedIcon ||
              resolvedIcon.includes("placehold.co")
                ? fallbackIcon
                : resolvedIcon;

            return (
              <Link
                key={item.id}
                href={
                  item.href && item.href !== "#"
                    ? item.href
                    : item.id === "p1"
                      ? "/vklady"
                      : "#"
                }
                style={{ ["--stagger-i" as string]: idx }}
                className="bank-stagger-item group flex h-[140px] w-1/2 flex-col items-center justify-center gap-3.5 rounded-[20px] px-0 py-6 transition-colors hover:bg-[#F6F6F8] sm:h-[179px] md:w-1/4"
              >
                <div className="relative h-24 w-24 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <Image
                    src={src}
                    alt={label}
                    fill
                    sizes="96px"
                    loading="eager"
                    unoptimized
                    onError={() => {
                      if (!failedIds[item.id]) {
                        setFailedIds((prev) => ({ ...prev, [item.id]: true }));
                      }
                    }}
                    className="object-contain"
                  />
                </div>
                <span className="text-center text-[17px] font-medium leading-[21px] text-[#1A1A2E]">
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

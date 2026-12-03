"use client";
/* eslint-disable @next/next/no-img-element -- CMS media, same as the rest of the home design (unoptimized) */

import { useState } from "react";
import { pickText, useLang } from "@/hooks/useLang";
import { Icon, PageHero, SmartLink } from "@/components/home/page/kit";
import { getMediaUrl } from "@/utils/mediaHelper";

/** A credit's hero in the main page's design (all four credit templates): crumbs, title, subtitle, CTAs, picture. */
export default function CreditHero({
  catalogLabel,
  title,
  subtitle,
  primary,
  primaryHref,
  secondary,
  secondaryHref,
  image,
  fallback,
}: {
  catalogLabel?: string;
  title: string;
  subtitle?: string;
  primary?: string;
  primaryHref: string;
  secondary?: string;
  secondaryHref?: string;
  image?: string;
  fallback?: string;
}) {
  const lang = useLang();
  const [failed, setFailed] = useState(false);
  const src = failed ? fallback : image || fallback;
  const catalog = catalogLabel || pickText(lang, "Кредиты", "Kreditlar", "Loans");

  return (
    <PageHero
      k={lang}
      crumbs={[
        { label: pickText(lang, "Главная", "Bosh sahifa", "Home"), href: "/" },
        { label: catalog, href: "/kredity" },
        { label: title },
      ]}
      eyebrow={catalog}
      title={title}
      lead={subtitle}
      cta={
        primary || secondary ? (
          <>
            {primary ? (
              <SmartLink href={primaryHref} className="tb-btn tb-btn--sun">
                {primary}
                <Icon name="arrow" className="tb-arrow" />
              </SmartLink>
            ) : null}
            {secondary ? (
              <SmartLink href={secondaryHref || "#calculator"} className="tb-btn tb-btn--ghost">
                {secondary}
              </SmartLink>
            ) : null}
          </>
        ) : undefined
      }
      aside={
        src ? (
          <aside className="tf-links pg-hero-media">
            <img
              src={getMediaUrl(src)}
              alt=""
              onError={() => {
                if (!failed && fallback && src !== fallback) setFailed(true);
              }}
            />
          </aside>
        ) : undefined
      }
    />
  );
}

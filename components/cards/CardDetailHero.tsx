"use client";
/* eslint-disable @next/next/no-img-element -- CMS media, same as the rest of the home design (unoptimized) */

import { pickText, useLang } from "@/hooks/useLang";
import { Checks, Icon, PageHero, SmartLink } from "@/components/home/page/kit";
import { CardDetailPageConfig } from "@/types/cards";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";

/** A card's hero in the main page's design: crumbs, title, subtitle, bullets, CTA and the card picture. */
export default function CardDetailHero({ config }: { config: CardDetailPageConfig }) {
  const lang = useLang();
  const t = (v: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(v, lang);

  const title = t(config.heroTitle) || t(config.product.title);
  const subtitle = t(config.heroSubtitle);
  const primaryCta = t(config.heroPrimaryCta);
  const bullets = (config.heroBullets ?? []).map(t).filter(Boolean);
  const imageSrc = getMediaUrl(config.heroImage || config.product.image, "");

  const crumbs = [
    { label: pickText(lang, "Главная", "Bosh sahifa", "Home"), href: "/" },
    ...(config.breadcrumbs ?? []).map((c) => ({ label: t(c.label), href: c.href })),
  ];

  return (
    <PageHero
      k={lang}
      crumbs={crumbs}
      eyebrow={pickText(lang, "Карты", "Kartalar", "Cards")}
      title={title}
      lead={subtitle}
      extra={bullets.length ? <Checks items={bullets} /> : undefined}
      cta={
        primaryCta ? (
          <SmartLink href={config.heroPrimaryHref || "#"} className="tb-btn tb-btn--sun">
            {primaryCta}
            <Icon name="arrow" className="tb-arrow" />
          </SmartLink>
        ) : undefined
      }
      aside={
        imageSrc ? (
          <aside className="tf-links pg-hero-media">
            <img src={imageSrc} alt={title} />
          </aside>
        ) : undefined
      }
    />
  );
}

"use client";
/* eslint-disable @next/next/no-img-element -- local artwork, same as the rest of the home design (unoptimized) */

import { pickText, useLang } from "@/hooks/useLang";
import { Checks, Icon, PageHero, SmartLink } from "@/components/home/page/kit";
import { DepositDetailPageConfig } from "@/types/deposits";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import { useSiteImage } from "@/components/SiteImagesProvider";

/** A deposit's hero in the main page's design: crumbs, title, subtitle, bullets, CTAs and the product picture. */
export default function DepositDetailHero({ config }: { config: DepositDetailPageConfig }) {
  const lang = useLang();
  const t = (v: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(v, lang);

  const title = t(config.heroTitle) || t(config.product.title);
  const subtitle = t(config.heroSubtitle) || t(config.product.description);
  const primaryCta = t(config.heroPrimaryCta) || pickText(lang, "Открыть вклад", "Omonat ochish", "Open deposit");
  const secondaryCta = t(config.heroSecondaryCta) || pickText(lang, "Подробнее", "Batafsil", "Details");
  const bullets = (config.heroBullets ?? []).map(t).filter(Boolean);
  const defaultArt = useSiteImage("deposits.detailHero");
  const image = getMediaUrl(config.product.image) || defaultArt;

  const crumbs = (config.breadcrumbs ?? []).map((c) => ({ label: t(c.label), href: c.href }));
  if (!crumbs.length || crumbs[0].href !== "/") crumbs.unshift({ label: pickText(lang, "Главная", "Bosh sahifa", "Home"), href: "/" });

  return (
    <PageHero
      k={lang}
      crumbs={crumbs}
      eyebrow={pickText(lang, "Вклады", "Omonatlar", "Deposits")}
      title={title}
      lead={subtitle}
      extra={bullets.length ? <Checks items={bullets} /> : undefined}
      cta={
        primaryCta || secondaryCta ? (
          <>
            {primaryCta ? (
              <SmartLink href={config.heroPrimaryHref || "#calculator"} className="tb-btn tb-btn--sun">
                {primaryCta}
                <Icon name="arrow" className="tb-arrow" />
              </SmartLink>
            ) : null}
            {secondaryCta ? (
              <SmartLink href={config.heroSecondaryHref || "#info"} className="tb-btn tb-btn--ghost">
                {secondaryCta}
              </SmartLink>
            ) : null}
          </>
        ) : undefined
      }
      aside={
        image ? (
          <aside className="tf-links pg-hero-media">
            <img src={image} alt="" />
          </aside>
        ) : undefined
      }
    />
  );
}

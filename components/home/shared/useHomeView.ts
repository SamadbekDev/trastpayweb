"use client";

import { useMemo } from "react";
import type { HomePageConfig, Language, OffersConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import {
  NEWS_PROMO_FALLBACK,
  OFFER_CARD_FALLBACKS,
  productIconFallback,
} from "@/utils/figmaAssets";
import { newsHref } from "@/utils/news";
import { t } from "./text";

/** CMS media → URL; empty values and placehold.co stubs fall back to the bundled Figma artwork. */
export function media(src: string | undefined, fallback: string): string {
  if (!src?.trim()) return fallback;
  const url = getMediaUrl(src, fallback);
  return !url || url.includes("placehold.co") ? fallback : url;
}

const real = (href?: string) => (href && href.trim() && href.trim() !== "#" ? href.trim() : "");

/** The CMS seed ships «#» for most product links: point them at the matching catalog. */
function productHref(id: string, label: string, href?: string): string {
  const own = real(href);
  if (own) return own;
  const l = label.toLowerCase();
  if (id === "p1" || /вклад|omonat|deposit/.test(l)) return "/vklady";
  if (/семейн|oilaviy|family/.test(l)) return "/dlya-semi";
  if (/перевод|o‘tkazma|o'tkazma|transfer/.test(l)) return "/perevody";
  if (/карт|karta|card/.test(l)) return "/karty";
  if (/кредит|ипотек|kredit|ipoteka|loan|mortgage/.test(l)) return "/kredity";
  return "#";
}

export type NewsSlide = {
  id: string;
  kind: "cms" | "press" | "promo";
  title: string;
  category: string;
  date: string;
  summary: string;
  href: string;
  image?: string;
  cta?: string;
};

/** «Предложения для вас» (CMS `offers`) → what the <Offers> slider shows; the home page and every other page use it. */
export function offersView(o: OffersConfig | undefined, lang: Language) {
  const L = (x: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(x, lang);
  return {
    title: L(o?.title),
    slides: (o?.slides || []).map((s, idx) => ({
      id: s.id,
      tag: L(s.tag),
      title: L(s.title),
      cta: L(s.ctaText),
      href: real(s.href) || "#",
      image: media(s.image, OFFER_CARD_FALLBACKS[idx % OFFER_CARD_FALLBACKS.length]),
    })),
  };
}

export function useHomeView(config: HomePageConfig, lang: Language) {
  return useMemo(() => {
    const L = (x: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(x, lang);

    /* ---------- hero ---------- */
    const h = config.hero;
    const hero = {
      title: L(h?.title),
      subtitle: L(h?.subtitle),
      buttonText: L(h?.buttonText),
      buttonHref:
        !h?.buttonHref || h.buttonHref === "#" || h.buttonHref === "#calculator" ? "/vklady" : h.buttonHref,
      sideCards: (h?.sideCards || []).map((c, index) => {
        const title = L(c.title);
        const bonus = index === 1 || /bonus|бонус|ставк|stavka/i.test(`${c.id} ${title}`);
        return {
          id: c.id,
          title,
          subtitle: L(c.subtitle),
          badge: L(c.badge),
          bonus,
        };
      }),
    };

    /* ---------- products ---------- */
    const products = {
      title: L(config.products?.title),
      items: (config.products?.items || []).map((p, idx) => {
        const label = L(p.label);
        return {
          id: p.id,
          label,
          href: productHref(p.id, label, p.href),
          icon: media(p.icon, productIconFallback(p.id, label, idx)),
        };
      }),
    };

    /* ---------- currency ---------- */
    const c = config.currency;
    const currency = {
      title: L(c?.title),
      updatedAt: c?.updatedAt || "",
      seeAllHref: "/valyuta",
            rates: (c?.rates || []).map((r) => ({
        id: r.id,
        code: r.code,
        name: L(r.name),
        buy: Number(r.buy) || 0,
        sell: Number(r.sell) || 0,
        cbu: Number(r.cbu) || 0,
        /** The rate shown on «/» (ticker, headline): the central-bank rate. */
        rate: Number(r.cbu) || Number(r.buy) || 0,
        flag: getMediaUrl(r.flag || ""),
      })),
    };

    /* ---------- news: the CMS items marked «show on home» (in CMS order), then the Telegram promo ---------- */
    const n = config.news;
    const offersTitle = L(config.offers?.title);
    const cmsTitle = L(n?.title);
    const cmsNews: NewsSlide[] = (n?.items || [])
      .filter((item) => item.showOnHome !== false)
      .map((item, idx) => ({
        id: item.id,
        kind: "cms",
        title: L(item.title),
        category: L(item.category),
        date: item.date,
        summary: L(item.summary),
        href: newsHref(item),
        image: media(item.image, OFFER_CARD_FALLBACKS[idx % OFFER_CARD_FALLBACKS.length]),
      }));
    const promo: NewsSlide[] = n?.promo
      ? [
          {
            id: "promo",
            kind: "promo",
            title: L(n.promo.title),
            category: "Telegram",
            date: "",
            summary: L(n.promo.subtitle),
            href: real(n.promo.href) || "https://t.me/trustbankuz",
            image: media(n.promo.image, NEWS_PROMO_FALLBACK),
            cta: L(n.promo.ctaText),
          },
        ]
      : [];
    const news = {
      // the CMS seed repeats «Предложения для вас» here — keep a real news heading in that case
      title: cmsTitle && cmsTitle !== offersTitle ? cmsTitle : t(lang, "bankNews"),
      slides: [...cmsNews, ...promo],
      allHref: "/press-tsentr",
    };

    /* ---------- offers ---------- */
    const offers = offersView(config.offers, lang);

    /* ---------- app banner («Мобильное приложение», CMS appBanner): also the 2nd hero button ---------- */
    const ab = config.appBanner;
    const stores = (ab?.stores || [])
      .filter((x) => real(x.url))
      .map((x) => ({ id: x.id, label: L(x.label), url: x.url.trim() }));
    const app = {
      eyebrow: L(ab?.eyebrow) || "Trastpay",
      title: L(ab?.title),
      text: L(ab?.text),
      primary: L(ab?.primary),
      href: real(ab?.primaryHref) || stores[0]?.url || "https://trastbank.uz/app",
      stores,
    };

    /* ---------- trust facts: the founding year is fixed, the rest comes from the CMS ---------- */
    const trust = {
      ratingValue: h?.ratingValue?.trim() || "",
      ratingLabel: L(h?.ratingLabel),
      officeCount: typeof config.officeCount === "number" ? config.officeCount : 0,
    };

    return { hero, products, currency, news, offers, app, trust };
  }, [config, lang]);
}

export type HomeView = ReturnType<typeof useHomeView>;

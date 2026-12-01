"use client";

import { useMemo } from "react";
import type { HomePageConfig, Language } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import {
  HERO_SIDE_CARD_FALLBACKS,
  NEWS_PROMO_FALLBACK,
  OFFER_CARD_FALLBACKS,
  productIconFallback,
} from "@/utils/figmaAssets";
import { PRESS_NEWS } from "@/data/extraSections";
import type { AppBannerConfig } from "@/api/pageService";
import { trDeep } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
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
      video: "/videos/hero-deposits.mp4",
      poster: "/videos/hero-deposits-poster.webp",
      sideCards: (h?.sideCards || []).map((c, index) => {
        const title = L(c.title);
        const bonus = index === 1 || /bonus|бонус|ставк|stavka/i.test(`${c.id} ${title}`);
        return {
          id: c.id,
          title,
          subtitle: L(c.subtitle),
          button: L(c.buttonText),
          href: real(c.buttonHref) || "/zayavki",
          badge: L(c.badge),
          bonus,
          image: media(c.image, bonus ? HERO_SIDE_CARD_FALLBACKS.bonusRate : HERO_SIDE_CARD_FALLBACKS.openAccount),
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
          featured: !!p.featured,
          href: productHref(p.id, label, p.href),
          icon: media(p.icon, productIconFallback(p.id, label, idx)),
        };
      }),
    };

    /* ---------- currency ---------- */
    const c = config.currency;
    const currency = {
      title: L(c?.title),
      haveLabel: L(c?.haveLabel),
      wantLabel: L(c?.wantLabel),
      amountLabel: L(c?.amountLabel),
      currencyLabel: L(c?.currencyLabel),
      seeAllText: L(c?.seeAllText),
      seeAllHref: real(c?.seeAllHref) || "/valyuta",
      defaultFrom: c?.defaultFrom || "USD",
      defaultTo: c?.defaultTo || "UZS",
      rates: (c?.rates || []).map((r) => ({
        id: r.id,
        code: r.code,
        name: L(r.name),
        rate: r.rate,
        flag: getMediaUrl(r.flag),
      })),
    };

    /* ---------- news: CMS items first, then the latest press-centre news, then the Telegram promo ---------- */
    const n = config.news;
    const offersTitle = L(config.offers?.title);
    const cmsTitle = L(n?.title);
    const cmsNews: NewsSlide[] = (n?.items || []).map((item, idx) => ({
      id: item.id,
      kind: "cms",
      title: L(item.title),
      category: L(item.category),
      date: item.date,
      summary: "",
      href: real(item.href) || "/press-tsentr",
      image: media(item.image, OFFER_CARD_FALLBACKS[idx % OFFER_CARD_FALLBACKS.length]),
    }));
    const press = trDeep(lang, PRESS_NEWS, PAGES_DICT, UI_DICT);
    const pressNews: NewsSlide[] = press
      .filter((_, i) => PRESS_NEWS[i].category === "Новости" || PRESS_NEWS[i].category === "Объявления")
      .slice(0, 4)
      .map((p) => ({
        id: p.id,
        kind: "press",
        title: lang === "uz" ? p.titleUz : p.titleRu,
        category: p.category,
        date: p.date,
        summary: p.summary,
        href: "/press-tsentr",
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
      slides: [...cmsNews, ...pressNews, ...promo],
      allHref: "/press-tsentr",
    };

    /* ---------- offers ---------- */
    const offers = {
      title: offersTitle,
      slides: (config.offers?.slides || []).map((s, idx) => ({
        id: s.id,
        tag: L(s.tag),
        title: L(s.title),
        cta: L(s.ctaText),
        href: real(s.href) || "#",
        bg: s.backgroundColor || "#0A2540",
        image: media(s.image, OFFER_CARD_FALLBACKS[idx % OFFER_CARD_FALLBACKS.length]),
      })),
    };

    /* ---------- trastpay ---------- */
    const tp = config.trastpay;
    const trastpay = {
      title: L(tp?.title) || "Trastpay",
      paragraphs: (tp?.paragraphs || []).map((p) => L(p)).filter(Boolean),
      cta: L(tp?.ctaText),
      href: real(tp?.ctaHref) || "/servisy#trastpay",
      image: media(tp?.image, OFFER_CARD_FALLBACKS[2]),
      stores: (config.footer?.qr || []).map((q) => ({ id: q.id, label: q.label, url: q.url })),
    };

    /* ---------- app banner («Мобильное приложение на ваш смартфон», CMS appBanner) ---------- */
    const ab = (config as HomePageConfig & { appBanner?: AppBannerConfig }).appBanner;
    const app = {
      title: L(ab?.title),
      text: L(ab?.text),
      primary: L(ab?.primary),
      href: real(ab?.primaryHref) || trastpay.stores[0]?.url || "https://trastbank.uz/app",
    };

    return { hero, products, currency, news, offers, trastpay, app };
  }, [config, lang]);
}

export type HomeView = ReturnType<typeof useHomeView>;

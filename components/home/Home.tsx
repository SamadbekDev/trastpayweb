"use client";
/* eslint-disable @next/next/no-img-element -- CMS media and local artwork, same as the rest of the home page (unoptimized) */

import { useEffect, useRef } from "react";
import Link from "next/link";
import type { HomePageConfig } from "@/types/pageConfig";
import { useLang } from "@/hooks/useLang";
import { useAppBannerConfig } from "@/hooks/useAppBannerConfig";
import { useHomeView, type NewsSlide } from "./shared/useHomeView";
import { useAutoSlider, useReveal } from "./shared/motion";
import { pad2, splitDate, t } from "./shared/text";
import { AppDownload, appDownloadFromBanner } from "./AppDownload";
import { Icon, Logo } from "./shared/icons";
import {
  Dolphin,
  DolphinDive,
  DolphinEmblem,
  DolphinHeroSurface,
  DolphinSwim,
} from "./shared/Dolphin";
import { Naqsh } from "./shared/Naqsh";
import {
  Calculator,
  Heading,
  Hero,
  Offers,
  Products,
  Rates,
  type P,
} from "./sections";
import { fontVars } from "./font";

const coverOf = (n: NewsSlide) => n.image;

/** How many news rows the list shows at once; the rest scroll inside it. */
const NEWS_VISIBLE = 5;
/** After the visitor scrolls / touches the list, the auto-slider leaves its scroll position alone this long. */
const NEWS_USER_HOLD = 8000;

/**
 * Keeps the active item of the news list in view. Only the list's own scrollTop moves (never the page), and never
 * while the visitor is hovering, touching or has just scrolled the list by hand — the slider must not yank it back.
 */
function useKeepInView(box: React.RefObject<HTMLDivElement | null>, index: number, count: number) {
  const userAt = useRef(0);
  const hovering = useRef(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const mark = () => {
      userAt.current = performance.now();
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering.current = true;
    };
    const onLeave = () => {
      hovering.current = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) mark();
    };
    el.addEventListener("wheel", mark, { passive: true });
    el.addEventListener("touchstart", mark, { passive: true });
    el.addEventListener("touchmove", mark, { passive: true });
    el.addEventListener("pointerdown", mark);
    el.addEventListener("keydown", onKey);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("wheel", mark);
      el.removeEventListener("touchstart", mark);
      el.removeEventListener("touchmove", mark);
      el.removeEventListener("pointerdown", mark);
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [box, count]);

  useEffect(() => {
    const el = box.current;
    const item = el?.children[index] as HTMLElement | undefined;
    if (!el || !item) return;
    if (hovering.current || performance.now() - userAt.current < NEWS_USER_HOLD) return;
    // tablets / phones: the list is a horizontal rail — bring the active card in from the side
    if (getComputedStyle(el).flexDirection === "row") {
      const left = item.offsetLeft;
      if (left >= el.scrollLeft && left + item.offsetWidth <= el.scrollLeft + el.clientWidth) return;
      el.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      return;
    }
    // .ns-list is position: relative, so offsetTop is measured inside the list (padding included)
    const start = item.offsetTop;
    const pad = parseFloat(getComputedStyle(el).paddingTop) || 0;
    if (start >= el.scrollTop && start + item.offsetHeight <= el.scrollTop + el.clientHeight) return;
    // align to whole rows so the window keeps showing exactly NEWS_VISIBLE complete items
    const top = start + item.offsetHeight > el.scrollTop + el.clientHeight ? start + item.offsetHeight + pad - el.clientHeight : start - pad;
    el.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, [box, index]);
}

/**
 * Sizes the news list to exactly NEWS_VISIBLE rows: measures the first five items (+ gaps + vertical padding) and
 * writes the height to `--ns-list-max-h`; re-measures on resize, font / language changes. With ≤ 5 news there is no
 * limit (no empty space), and `is-more` (the bottom fade) shows only while there is something left to scroll to.
 */
function useNewsListHeight(box: React.RefObject<HTMLDivElement | null>, count: number) {
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let raf = 0;
    const syncMore = () => {
      const more = el.scrollHeight - el.clientHeight - el.scrollTop > 2;
      el.classList.toggle("is-more", more);
    };
    const measure = () => {
      raf = 0;
      const items = el.children;
      if (items.length > NEWS_VISIBLE) {
        const last = items[NEWS_VISIBLE - 1] as HTMLElement;
        const padBottom = parseFloat(getComputedStyle(el).paddingBottom) || 0;
        el.style.setProperty("--ns-list-max-h", `${Math.ceil(last.offsetTop + last.offsetHeight + padBottom)}px`);
      } else {
        el.style.setProperty("--ns-list-max-h", "none");
      }
      syncMore();
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    for (const child of Array.from(el.children).slice(0, NEWS_VISIBLE)) ro.observe(child);
    el.addEventListener("scroll", syncMore, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("scroll", syncMore);
    };
  }, [box, count]);
}

/**
 * The main page «/»: hero with the rates ticker, news, products, rates + converter, calculator, offers and the
 * «download the app» block, in Trastpay blues with a deep hero (.hv1.hv4.hv4-deep). The logo's dolphin swims down the
 * page with the scroll (DolphinDive); girih ornaments sit on the blue panels, the half mandala on the white sections.
 */
export default function Home({ config }: { config: HomePageConfig }) {
  const lang = useLang();
  const v = useHomeView(config, lang);
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  // one source for the block on every page: the shared CMS app banner; the home config only fills gaps
  const banner = useAppBannerConfig();
  const app = appDownloadFromBanner(banner, lang, {
    eyebrow: v.app.eyebrow,
    title: v.app.title || v.app.eyebrow,
    text: v.app.text,
    cta: v.app.primary,
    href: v.app.href,
    stores: v.app.stores,
  });

  return (
    <div ref={root} className={`hv1 hv4 hv4-deep ${fontVars}`}>
      <Hero v={v} lang={lang} decor={<DolphinHeroSurface />} />
      <News v={v} lang={lang} />
      <Products v={v} lang={lang} decor={<Naqsh kind="mandala" side="right" />} />
      <Rates v={v} lang={lang} decor={<Naqsh kind="mandala" side="left" />} />
      <Calculator
        config={config}
        lang={lang}
        decor={<Naqsh kind="mandala" side="right" />}
        resultDecor={<DolphinSwim className="dsw--calc dsw--reverse" />}
      />
      <Offers offers={v.offers} lang={lang} decor={<DolphinEmblem className="de--offers" />} />
      <AppDownload data={app} />
      <DolphinDive />
    </div>
  );
}

/* ================= NEWS — big picture + playlist ================= */

function News({ v, lang }: P) {
  const slides = v.news.slides;
  const s = useAutoSlider(slides.length, 6500);
  const list = useRef<HTMLDivElement>(null);
  useKeepInView(list, s.index, slides.length);
  useNewsListHeight(list, slides.length);
  if (!slides.length) return null;
  const x = slides[s.index];
  const d = splitDate(x.date, lang);
  const img = coverOf(x);

  return (
    <section className="tb-section n4 ns" id="hv4-news">
      <Naqsh kind="girih" side="left" size="lg" className="nq--news" />
      <div className="tb-container">
        <div className="n4__panel tb-on-deep" data-rv>
          <span className="n4__glow" aria-hidden />
          <DolphinSwim className="dsw--news" withCurrent />
          <div className="tb-section__head">
            <Heading eyebrow={t(lang, "pressCenter")} title={v.news.title} />
            <div className="tb-head-actions">
              <button
                type="button"
                className="tb-round n4-round"
                onClick={s.prev}
                aria-label={t(lang, "prev")}
              >
                <Icon name="arrowL" />
              </button>
              <button
                type="button"
                className="tb-round n4-round"
                onClick={s.next}
                aria-label={t(lang, "next")}
              >
                <Icon name="arrow" />
              </button>
              <Link className="tb-btn tb-btn--ghost" href={v.news.allHref}>
                {t(lang, "allNews")}
                <span className="tb-arrow">
                  <Icon name="arrow" />
                </span>
              </Link>
            </div>
          </div>

          <div
            className="ns-grid"
            {...s.bind}
            aria-roledescription="carousel"
            aria-label={v.news.title}
          >
            <article className="ns-spot">
              <div key={`m${s.index}`} className="ns-spot__media">
                {img ? (
                  <img src={img} alt="" />
                ) : (
                  <div className="n4-type">
                    <Logo />
                    <span className="big">{d.day || "✦"}</span>
                    <span className="mon">{d.rest || x.category}</span>
                  </div>
                )}
              </div>
              <span className="ns-spot__num" aria-hidden>
                <b>{pad2(s.index + 1)}</b>/{pad2(slides.length)}
              </span>
              <div
                className="ns-spot__info"
                key={`i${s.index}`}
                aria-live="polite"
              >
                <div className="ns-spot__meta">
                  <span className="tb-badge tb-badge--glass">{x.category}</span>
                  {x.date && <time>{d.full}</time>}
                </div>
                <h3>{x.title}</h3>
                {x.summary && <p>{x.summary}</p>}
                <div>
                  <Link href={x.href} className="tb-btn tb-btn--sun">
                    {x.cta || t(lang, "more")}
                    <span className="tb-arrow">
                      <Icon
                        name={x.kind === "promo" ? "telegram" : "arrowUR"}
                      />
                    </span>
                  </Link>
                </div>
              </div>
            </article>

            <div
              className="ns-list"
              ref={list}
              // swiping the rail scrolls the rail — it must not also flip the spotlight (the grid's swipe handler)
              onTouchStart={(e) => e.stopPropagation()}
              onTouchEnd={(e) => e.stopPropagation()}
            >
              {slides.map((n, i) => {
                const nd = splitDate(n.date, lang);
                const pic = coverOf(n);
                const on = i === s.index;
                return (
                  <button
                    key={n.id}
                    type="button"
                    className={`ns-item${on ? " is-active" : ""}`}
                    onClick={() => s.go(i)}
                    aria-label={`${t(lang, "slide")} ${i + 1}: ${n.title}`}
                    aria-current={on}
                  >
                    <span className="ns-item__bar">
                      {on && <i key={s.cycle} {...s.progress} />}
                    </span>
                    <span className="ns-item__thumb">
                      {pic ? (
                        <img src={pic} alt="" loading="lazy" />
                      ) : (
                        <Dolphin className="ns-item__mark" />
                      )}
                    </span>
                    <span className="ns-item__text">
                      <span className="ns-item__meta">
                        {n.category}
                        {n.date && ` · ${nd.full}`}
                      </span>
                      <span className="ns-item__title">{n.title}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
/* eslint-disable @next/next/no-img-element -- CMS media and local artwork, same as the rest of the home page (unoptimized) */

import { useEffect, useRef } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import type { HomePageConfig } from "@/types/pageConfig";
import { useLang } from "@/hooks/useLang";
import { useHomeView, type NewsSlide } from "../shared/useHomeView";
import {
  useAutoSlider,
  usePrefersReducedMotion,
  useReveal,
} from "../shared/motion";
import { pad2, splitAccent, splitDate, t } from "../shared/text";
import { Icon, Logo } from "../shared/icons";
import {
  Dolphin,
  DolphinDive,
  DolphinEmblem,
  DolphinHeroSurface,
  DolphinLeap,
  DolphinSwim,
} from "../shared/Dolphin";
import { Naqsh, type MandalaTone, type NaqshKind } from "../shared/Naqsh";
import {
  Calculator,
  Heading,
  Hero,
  Offers,
  Products,
  Rates,
  type P,
} from "../v1/Home01";
import { v1Display, v1Sans } from "../v1/font";
import "../v1/home01.css";
import "./home04.css";
import "./news-layouts.css";

/** App screens of Trastpay (two phones) — the picture of the 3D download block. */
const APP_SHOT = "/images/offers/trastpay.webp";

/** Illustrative covers (the site's own artwork) for the press-centre news that come without a picture. */
const PRESS_COVERS: Record<string, string> = {
  "n-1": "/images/about-bank/hero-filialy.jpg",
  "n-2": "/images/figma/home/calculator-coins.webp",
  "n-3": "/images/investors/analytics.png",
  "n-4": "/images/about-bank/hero-rekvizity.jpg",
  "n-5": "/images/about-bank/overview-mission.jpg",
};
const coverOf = (n: NewsSlide) => n.image || PRESS_COVERS[n.id];

/** Keeps the active item of a scrollable row / column in view (scrolls only that box, never the page). */
function useKeepInView(
  box: React.RefObject<HTMLDivElement | null>,
  index: number,
  axis: "x" | "y",
) {
  useEffect(() => {
    const el = box.current;
    const item = el?.children[index] as HTMLElement | undefined;
    if (!el || !item) return;
    const start = axis === "x" ? item.offsetLeft : item.offsetTop;
    const size = axis === "x" ? item.offsetWidth : item.offsetHeight;
    const pos = axis === "x" ? el.scrollLeft : el.scrollTop;
    const view = axis === "x" ? el.clientWidth : el.clientHeight;
    if (start >= pos && start + size <= pos + view) return;
    el.scrollTo({
      [axis === "x" ? "left" : "top"]: Math.max(
        0,
        start - (axis === "x" ? 0 : 12),
      ),
      behavior: "smooth",
    });
  }, [box, index, axis]);
}

/**
 * /home04 — the «Trastbank 2.0» look of /home01 re-coloured in Trastpay blues (#014CE6 → #0039B3)
 * with gradients everywhere, an editorial news story and a 3D «download the app» block.
 * `skin` adds a colour variant on top (`hv4-deep` = /home02, `hv4-night` = /home03); the layout is the same.
 * `dolphin` brings the logo's dolphin to life: `leap` (/home03 — leaps over the hero horizon, swims in the news, leaps
 * in the offers) or `dive` (/home02 — swims down the page with the scroll).
 */
export default function Home04({
  config,
  skin = "",
  dolphin,
  news = "track",
  naqsh,
  mandala,
}: {
  config: HomePageConfig;
  skin?: string;
  dolphin?: "leap" | "dive";
  /** Samarkand ornament field (`size="lg"`, denser on the light sections) behind News (left), Products (right),
   *  Rates (left), Calculator (right) and the app block (left): `girih` on «/», `islimi` on /home03, `sitora` on /home04 */
  naqsh?: NaqshKind;
  /** the white sections (Products, Rates, Calculator) get the mandala in this colourway instead of `naqsh` */
  mandala?: MandalaTone;
  /** news block: `track` (/home04 — story + numbered strip) or `spotlight` (/home02, /home03 — big picture +
   *  playlist with thumbnails) */
  news?: "track" | "spotlight";
}) {
  const lang = useLang();
  const v = useHomeView(config, lang);
  const lightDecor = (side: "left" | "right") =>
    mandala ? (
      <Naqsh kind="mandala" tone={mandala} side={side} />
    ) : naqsh ? (
      <Naqsh kind={naqsh} side={side} size="lg" dense />
    ) : null;
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  useReveal(root);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty(
        "--p",
        String(h > 0 ? window.scrollY / h : 0),
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={root}
      className={`hv1 hv4 ${skin} ${v1Display.variable} ${v1Sans.variable}`}
    >
      <div ref={bar} className="tb-progress" aria-hidden />
      <Hero
        v={v}
        lang={lang}
        tone="blue"
        dockClass={`hv4 ${skin}`}
        decor={
          dolphin === "leap" ? (
            <DolphinLeap className="dl--hero" showArc />
          ) : dolphin === "dive" ? (
            <DolphinHeroSurface />
          ) : null
        }
      />
      {news === "spotlight" ? (
        <NewsSpotlight
          v={v}
          lang={lang}
          swim={dolphin === "leap" || dolphin === "dive"}
          naqsh={naqsh}
        />
      ) : (
        <News
          v={v}
          lang={lang}
          swim={dolphin === "leap" || dolphin === "dive"}
          naqsh={naqsh}
        />
      )}
      <Products
        v={v}
        lang={lang}
        decor={lightDecor("right")}
      />
      <Rates
        v={v}
        lang={lang}
        decor={lightDecor("left")}
      />
      <Calculator
        config={config}
        lang={lang}
        decor={lightDecor("right")}
        resultDecor={
          dolphin === "leap" || dolphin === "dive" ? (
            <DolphinSwim className="dsw--calc dsw--reverse" />
          ) : null
        }
      />
      <Offers
        v={v}
        lang={lang}
        decor={
          dolphin === "leap" ? (
            <DolphinLeap className="dl--offers" showArc />
          ) : dolphin === "dive" ? (
            <DolphinEmblem className="de--offers" />
          ) : null
        }
      />
      <AppDownload
        v={v}
        lang={lang}
        swim={dolphin === "leap" || dolphin === "dive"}
        naqsh={naqsh}
      />
      {dolphin === "dive" && <DolphinDive />}
    </div>
  );
}

/* ================= NEWS — the /home03 story layout ================= */

function News({
  v,
  lang,
  swim,
  naqsh,
}: P & { swim?: boolean; naqsh?: NaqshKind }) {
  const slides = v.news.slides;
  const s = useAutoSlider(slides.length, 6500);
  if (!slides.length) return null;
  const x = slides[s.index];
  const d = splitDate(x.date, lang);

  return (
    <section className="tb-section n4" id="hv4-news">
      {naqsh && <Naqsh kind={naqsh} side="left" size="lg" className="nq--news" />}
      <div className="tb-container">
        <div className="n4__panel tb-on-deep" data-rv>
          <span className="n4__glow" aria-hidden />
          {swim && <DolphinSwim className="dsw--news" withCurrent />}
          <div className="tb-section__head">
            <Heading eyebrow={t(lang, "pressCenter")} title={v.news.title} />
            <div className="tb-head-actions">
              <span className="n4-counter" aria-hidden>
                <b>{pad2(s.index + 1)}</b> / {pad2(slides.length)}
              </span>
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
            {...s.bind}
            aria-roledescription="carousel"
            aria-label={v.news.title}
          >
            <div className="n4-story">
              <Link
                href={x.href}
                className="n4-visual"
                tabIndex={-1}
                aria-hidden
              >
                <div key={`v${s.index}`} className="n4-visual__in">
                  {x.image ? (
                    <img src={x.image} alt="" />
                  ) : (
                    <div className="n4-type">
                      <Logo tone="white" />
                      <span className="big">{d.day || "✦"}</span>
                      <span className="mon">{d.rest || x.category}</span>
                    </div>
                  )}
                </div>
              </Link>
              <div className="n4-text" key={`t${s.index}`} aria-live="polite">
                <div className="n4-cat">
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
            </div>

            <div className="n4-track">
              {slides.map((n, i) => (
                <button
                  key={n.id}
                  type="button"
                  className={
                    i === s.index ? "is-active" : i < s.index ? "is-done" : ""
                  }
                  onClick={() => s.go(i)}
                  aria-label={`${t(lang, "slide")} ${i + 1}: ${n.title}`}
                  aria-current={i === s.index}
                >
                  <span>
                    {i === s.index ? (
                      <i key={s.cycle} {...s.progress} />
                    ) : (
                      <i />
                    )}
                  </span>
                  <b>{pad2(i + 1)}</b>
                  <small>{n.title}</small>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= NEWS — /home03 «spotlight + playlist» ================= */

function NewsSpotlight({
  v,
  lang,
  swim,
  naqsh,
}: P & { swim?: boolean; naqsh?: NaqshKind }) {
  const slides = v.news.slides;
  const s = useAutoSlider(slides.length, 6500);
  const list = useRef<HTMLDivElement>(null);
  useKeepInView(list, s.index, "y");
  if (!slides.length) return null;
  const x = slides[s.index];
  const d = splitDate(x.date, lang);
  const img = coverOf(x);

  return (
    <section className="tb-section n4 ns" id="hv4-news">
      {naqsh && <Naqsh kind={naqsh} side="left" size="lg" className="nq--news" />}
      <div className="tb-container">
        <div className="n4__panel tb-on-deep" data-rv>
          <span className="n4__glow" aria-hidden />
          {swim && <DolphinSwim className="dsw--news" withCurrent />}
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
                    <Logo tone="white" />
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

            <div className="ns-list" ref={list}>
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

/* ================= DOWNLOAD THE APP — big 3D phones ================= */

function AppDownload({
  v,
  lang,
  swim,
  naqsh,
}: P & { swim?: boolean; naqsh?: NaqshKind }) {
  const tp = v.trastpay;
  const app = v.app;
  const stage = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { head, tail } = splitAccent(app.title || tp.title);
  const cta = app.primary || t(lang, "download");

  // the phones turn slightly towards the pointer (calm 3D, like the hero cards)
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = stage.current?.querySelector<HTMLElement>(".app4__device");
    if (!el || reduced || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const cx = (e.clientX - r.left) / r.width - 0.5;
    const cy = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(cx * 12).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-cy * 8).toFixed(2)}deg`);
  };
  const onLeave = () => {
    const el = stage.current?.querySelector<HTMLElement>(".app4__device");
    el?.style.setProperty("--ry", "0deg");
    el?.style.setProperty("--rx", "0deg");
  };

  return (
    <section className="tb-section" id="hv1-trastpay">
      <div className="tb-container">
        <div
          className="app4"
          data-rv
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          {naqsh && (
            <Naqsh kind={naqsh} side="left" size="lg" className="nq--on-deep" />
          )}
          {swim && <DolphinSwim className="dsw--app" withCurrent />}
          <div className="app4__text">
            <span className="tb-eyebrow is-light">{tp.title}</span>
            <h2 className="app4__title">
              {head} <span className="app4__accent">{tail}</span>
            </h2>
            {app.text && <p className="app4__lead">{app.text}</p>}
            <div className="app4__cta">
              <a
                className="tb-btn tb-btn--sun"
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {cta}
                <span className="tb-arrow">
                  <Icon name="arrow" />
                </span>
              </a>
              {tp.stores.map((s, i) => (
                <a
                  key={s.id}
                  className="app4__store"
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name={i === 0 ? "apple" : "phone2"} size={18} />
                  {s.label}
                </a>
              ))}
            </div>
            <a
              className="app4__qr"
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="app4__qrcode">
                <QRCodeSVG
                  value={app.href}
                  size={64}
                  bgColor="#ffffff"
                  fgColor="#0039b3"
                  level="M"
                />
              </span>
              <span>{t(lang, "scanQr")}</span>
            </a>
          </div>

          <div className="app4__stage" ref={stage} aria-hidden>
            <span className="app4__light" />
            <div className="app4__device">
              <img src={APP_SHOT} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

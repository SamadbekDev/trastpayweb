"use client";
/* eslint-disable @next/next/no-img-element -- CMS media and local artwork, same as the rest of the home page (unoptimized) */

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import type { HomePageConfig, Language } from "@/types/pageConfig";
import type { HomeView } from "./shared/useHomeView";
import { useConverter } from "./shared/useConverter";
import { termText, useCalcModel } from "./shared/useCalcModel";
import {
  tiltHandlers,
  useCountUp,
  useIsoLayoutEffect,
  usePrefersReducedMotion,
  useTween,
} from "./shared/motion";
import { fmtMoney, fmtNum, fmtShort, splitAccent, t, trustFacts, vars } from "./shared/text";
import { Icon, Logo } from "./shared/icons";
import { RailArrows, RailTrack, SuggestRail, useRail } from "./shared/Rail";
import { fontVars } from "./font";
import "./home.css";

/* Sections of the home design: the main page «/» (Home.tsx) and, in parts, /tarify, /dlya-semi and /premium. */

export type P = { v: HomeView; lang: Language };

export function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  const { head, tail } = splitAccent(title);
  return (
    <div data-rv>
      <span className="tb-eyebrow">{eyebrow}</span>
      <h2 className="tb-h2">
        {head} <span className="tb-accent">{tail}</span>
      </h2>
    </div>
  );
}

/* ================= HERO ================= */

/** Animated wave lines (white and ice-cyan) at the bottom of the Trastpay-blue heroes. */
export function Waves() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    let time = 0;
    let raf = 0;
    let visible = true;
    const size = () => {
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < 18; i++) {
        const k = i / 18;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 8) {
          const y =
            H * (0.55 + k * 0.5) +
            Math.sin(x * 0.0035 + time * (0.6 + k) + i * 0.5) * (26 + k * 30) +
            Math.sin(x * 0.009 - time * 0.8 + i) * 8;
          if (x) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.strokeStyle = i % 5 === 0 ? `rgba(127,231,255,${0.3 - k * 0.14})` : `rgba(255,255,255,${0.2 - k * 0.11})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      time += 0.012;
      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };
    size();
    draw();
    const ro = new ResizeObserver(() => {
      size();
      if (reduced || !visible) draw();
    });
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && !reduced) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);
  return <canvas ref={ref} className="tb-hero__canvas" aria-hidden />;
}

function TrustFact({ value, count, label }: { value: string; count?: number; label: string }) {
  const c = useCountUp<HTMLElement>(count);
  return (
    <div>
      <b ref={c.ref} className="tb-num">
        {count != null && c.value != null ? c.value : value}
      </b>
      <span>{label}</span>
    </div>
  );
}

type Rate = HomeView["currency"]["rates"][number];

function TickerTrack({ rates, lang }: { rates: Rate[]; lang: Language }) {
  const reps = rates.length ? Math.max(2, Math.ceil(8 / rates.length)) : 0;
  const items = Array.from({ length: reps }, () => rates).flat();
  return (
    <div className="tb-ticker__track">
      {[...items, ...items].map((r, i) => (
        <div className="tb-ticker__item" key={`${r.id}-${i}`} aria-hidden={i >= rates.length || undefined}>
          <span className="tb-live" />
          <img src={r.flag} alt="" />
          <b>{r.code}</b>
          <span className="tb-num">{r.name}</span>
          <span className="tb-num">
            <strong>{fmtNum(r.rate)}</strong> {t(lang, "sum")}
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * Rates ticker that belongs to the whole page: it sits at the bottom of the hero and, whenever
 * that strip is out of view (scrolled past, or below the fold on phones), the same strip is docked
 * to the bottom of the screen and travels with the page.
 */
function RatesTicker({ rates, lang, title }: { rates: Rate[]; lang: Language; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const [docked, setDocked] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setDocked(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // the docked strip covers the bottom of the screen: publish its height (--tb-dock-h on <html>) so the footer
  // keeps its last lines and buttons above it
  useEffect(() => {
    const el = dock.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const root = document.documentElement;
    const ro = new ResizeObserver(() => root.style.setProperty("--tb-dock-h", `${Math.ceil(el.offsetHeight)}px`));
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--tb-dock-h");
    };
  }, [mounted, rates.length]);
  if (!rates.length) return null;
  return (
    <>
      <div ref={ref} className="tb-ticker" aria-label={title}>
        <TickerTrack rates={rates} lang={lang} />
      </div>
      {mounted &&
        createPortal(
          <div ref={dock} className={`hv1 tb-dock ${fontVars} hv4 hv4-deep${docked ? " is-on" : ""}`} aria-hidden={!docked}>
            <div className="tb-ticker">
              <TickerTrack rates={rates} lang={lang} />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

/** `decor` = extra artwork layered inside the hero (behind the content): the dolphin's water surface on «/». */
export function Hero({ v, lang, decor }: P & { decor?: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { head, tail } = splitAccent(v.hero.title);
  const headWords = head ? head.split(/\s+/) : [];
  const tailWords = tail.split(/\s+/);
  const bonus = v.hero.sideCards.find((c) => c.bonus);
  const account = v.hero.sideCards.find((c) => !c.bonus);
  const usd = v.currency.rates.find((r) => r.code === "USD") || v.currency.rates[0];

  // parallax: at most one DOM write per frame (pointermove fires far more often than the screen repaints,
  // and every write used to force a layout read + restart the cards' transitions — the hero stuttered)
  const move = useRef({ raf: 0, x: 0, y: 0 });
  useEffect(() => () => cancelAnimationFrame(move.current.raf), []);
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = stage.current;
    if (!el || reduced || e.pointerType === "touch") return;
    // the desktop stage only — on tablets/phones the cards are laid out in a grid without parallax
    if (window.matchMedia("(max-width: 960px)").matches) return;
    const m = move.current;
    m.x = e.clientX;
    m.y = e.clientY;
    if (m.raf) return;
    m.raf = requestAnimationFrame(() => {
      m.raf = 0;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const cx = Math.max(-0.5, Math.min(0.5, (m.x - r.left) / r.width - 0.5));
      const cy = Math.max(-0.5, Math.min(0.5, (m.y - r.top) / r.height - 0.5));
      el.querySelectorAll<HTMLElement>("[data-depth]").forEach((n) => {
        const d = Number(n.dataset.depth);
        n.style.translate = `${(cx * 18 * d).toFixed(1)}px ${(cy * 18 * d).toFixed(1)}px`;
      });
      el.querySelectorAll<HTMLElement>("[data-tilt]").forEach((n) => {
        n.style.setProperty("--ry", `${(cx * 24 - 10).toFixed(2)}deg`);
        n.style.setProperty("--rx", `${(-cy * 18 + 6).toFixed(2)}deg`);
      });
    });
  };

  let w = 0;
  const word = (x: string) => (
    <span className="tb-word">
      <span style={{ animationDelay: `${0.08 * w++}s` }}>{x}</span>
    </span>
  );

  return (
    <section className="tb-hero tb-on-deep" onPointerMove={onMove}>
      <Waves />
      <div className="tb-hero__glow" aria-hidden />
      {decor}
      <div className="tb-container">
        <div className="tb-hero__grid">
          <div>
            <span className="tb-eyebrow">{t(lang, "since")}</span>
            <h1 className="tb-hero__title" aria-label={v.hero.title}>
              {headWords.map((x, i) => (
                <Fragment key={`h${i}`}>{word(x)} </Fragment>
              ))}
              <em>
                {tailWords.map((x, i) => (
                  <Fragment key={`t${i}`}>
                    {word(x)}
                    {i < tailWords.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </em>
            </h1>
            {v.hero.subtitle && <p className="tb-hero__lead">{v.hero.subtitle}</p>}
            <div className="tb-hero__cta">
              {v.hero.buttonText && (
                <Link className="tb-btn tb-btn--sun tb-btn--lg" href={v.hero.buttonHref}>
                  {v.hero.buttonText}
                  <span className="tb-arrow">
                    <Icon name="arrow" />
                  </span>
                </Link>
              )}
              <a className="tb-btn tb-btn--glass tb-btn--lg" href="#hv1-trastpay">
                <Icon name="phone2" /> {v.app.eyebrow}
              </a>
            </div>
            <div className="tb-hero__trust">
              {trustFacts(lang, v.trust).map((f) => (
                <TrustFact key={f.value} {...f} />
              ))}
            </div>
          </div>

          <div className="tb-hero__stage" ref={stage} aria-hidden>
            <div className="tb-stage-card" data-depth="1" style={{ left: "8%", top: "16%" }}>
              <div className="tb-bankcard tb-bankcard--elite" data-tilt style={vars({ "--ry": "-14deg", "--rx": "8deg" })}>
                <div className="tb-bankcard__top">
                  <Logo />
                  <span className="tb-bankcard__tier">World Elite</span>
                </div>
                <div className="tb-bankcard__chip" />
                <div className="tb-bankcard__pan">5614 •••• •••• 1994</div>
                <div className="tb-bankcard__bottom">
                  <span>Trastbank</span>
                  <span className="tb-bankcard__net">mastercard</span>
                </div>
              </div>
            </div>
            <div className="tb-stage-card" data-depth="1.6" style={{ left: "22%", top: "42%" }}>
              <div className="tb-bankcard" data-tilt style={vars({ "--ry": "-10deg", "--rx": "6deg" })}>
                <div className="tb-bankcard__top">
                  <Logo />
                  <span className="tb-bankcard__tier">Visa · Humo</span>
                </div>
                <div className="tb-bankcard__chip" />
                <div className="tb-bankcard__pan">4067 •••• •••• 2026</div>
                <div className="tb-bankcard__bottom">
                  <span>Trastbank</span>
                  <span className="tb-bankcard__net">VISA</span>
                </div>
              </div>
            </div>
            {bonus && (
              <div className="tb-float-chip" data-depth="2.4" style={{ left: 0, top: "3%" }}>
                <i>
                  <Icon name="percent" />
                </i>
                <div>
                  <b>{bonus.badge || bonus.title}</b>
                  <small>{bonus.badge ? bonus.title : bonus.subtitle}</small>
                </div>
              </div>
            )}
            {usd && (
              <div className="tb-float-chip" data-depth="3" style={{ right: 0, top: "30%", animationDelay: "-2s" }}>
                <i className="is-lagoon">
                  <Icon name="arrowUR" />
                </i>
                <div>
                  <b className="tb-num">
                    1 {usd.code} = {fmtNum(usd.rate)}
                  </b>
                  <small>{v.currency.title}</small>
                </div>
              </div>
            )}
            {account && (
              <div className="tb-float-chip" data-depth="2" style={{ left: "10%", bottom: 0, animationDelay: "-4s" }}>
                <i>
                  <Icon name="bolt" />
                </i>
                <div>
                  <b>{account.title}</b>
                  <small>{account.subtitle}</small>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <RatesTicker rates={v.currency.rates} lang={lang} title={v.currency.title} />
    </section>
  );
}

/* ================= PRODUCTS (bento) ================= */

const TILE = ["tb-tile--brand", "tb-tile--deep", "tb-tile--wide", "tb-tile--sun"];

export function Products({ v, lang, decor }: P & { decor?: ReactNode }) {
  const items = v.products.items;
  if (!items.length) return null;
  const bonus = v.hero.sideCards.find((c) => c.bonus)?.badge;
  return (
    <section className="tb-section tb-section--alt" id="hv1-products">
      {decor}
      <div className="tb-container">
        <div className="tb-section__head">
          <Heading eyebrow={t(lang, "products")} title={v.products.title} />
          {v.hero.subtitle && (
            <p className="tb-lead" data-rv style={vars({ "--i": 1 })}>
              {v.hero.subtitle}
            </p>
          )}
        </div>
        <div className="tb-bento">
          {items.map((p, i) => (
            <Link key={p.id} href={p.href} className={`tb-tile ${TILE[i] ?? ""}`} data-rv style={vars({ "--i": i % 4 })}>
              {i === 0 && bonus && (
                <span className="tb-badge" style={{ alignSelf: "flex-start", position: "relative", zIndex: 1 }}>
                  {bonus}
                </span>
              )}
              <span className="tb-tile__go">
                <Icon name="arrowUR" />
              </span>
              <h3>{p.label}</h3>
              <span className="tb-tile__more">{t(lang, "more")} →</span>
              {p.icon && <img className="tb-tile__icon" src={p.icon} alt="" loading="lazy" />}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= RATES + CONVERTER ================= */

export function Rates({ v, lang, decor }: P & { decor?: ReactNode }) {
  const c = v.currency;
  const cv = useConverter(c.rates, "USD", "UZS");
  if (!c.rates.length) return null;
  return (
    <section className="tb-section" id="hv1-rates">
      {decor}
      <div className="tb-container">
        <div className="tb-section__head">
          <Heading eyebrow={t(lang, "rates")} title={c.title || t(lang, "rates")} />
          <Link className="tb-btn tb-btn--ghost" href={c.seeAllHref} data-rv style={vars({ "--i": 1 })}>
            {t(lang, "allRates")}
            <span className="tb-arrow">
              <Icon name="arrow" />
            </span>
          </Link>
        </div>
        <div className="tb-rates">
          <div className="tb-panel tb-rates__panel" data-rv>
            <div className="tb-rates__hero">
              <div>
                <span className="tb-badge tb-badge--brand">
                  <span className="tb-live" /> {t(lang, "live")}
                </span>
                <div className="tb-rates__big tb-num">
                  {fmtNum(c.rates[0].rate)}
                  <small>{t(lang, "sum")}</small>
                </div>
                <span className="tb-rates__cap">
                  1 {c.rates[0].code} · {c.rates[0].name}
                  {c.updatedAt ? ` · ${t(lang, "updated")} ${c.updatedAt}` : ""}
                </span>
              </div>
              <img src={c.rates[0].flag} alt="" />
            </div>
            <table className="tb-rates__table">
              <thead>
                <tr>
                  <th>{t(lang, "currency")}</th>
                  <th>{t(lang, "buy")}</th>
                  <th>{t(lang, "sell")}</th>
                </tr>
              </thead>
              <tbody>
                {c.rates.map((r, i) => (
                  <tr key={r.id} style={vars({ "--i": i })}>
                    <td>
                      <span className="tb-cur">
                        <img src={r.flag} alt="" />
                        <span>
                          {r.code}
                          <small>{r.name}</small>
                        </span>
                      </span>
                    </td>
                    <td>{fmtNum(r.buy)}</td>
                    <td>{fmtNum(r.sell)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="tb-panel tb-conv tb-on-deep" data-rv style={vars({ "--i": 1 })}>
            <span className="tb-eyebrow">{t(lang, "converter")}</span>
            <label className="tb-field-label" htmlFor="hv1-amount">
              {t(lang, "haveLabel")}
            </label>
            <div className="tb-field">
              <input
                id="hv1-amount"
                inputMode="decimal"
                autoComplete="off"
                placeholder="0"
                value={cv.display}
                onChange={(e) => cv.onAmount(e.target.value)}
              />
              <select value={cv.from} onChange={(e) => cv.setFrom(e.target.value)} aria-label={t(lang, "currency")}>
                {cv.codes.map((code) => (
                  <option key={code}>{code}</option>
                ))}
              </select>
            </div>
            <button type="button" className="tb-swap" onClick={cv.swap} aria-label="Swap">
              <Icon name="swap" size={18} />
            </button>
            <span className="tb-field-label" style={{ marginTop: 0 }}>
              {t(lang, "wantLabel")}
            </span>
            <div className="tb-field">
              <output aria-live="polite">{fmtNum(cv.result)}</output>
              <select value={cv.to} onChange={(e) => cv.setTo(e.target.value)} aria-label={t(lang, "currency")}>
                {cv.codes.map((code) => (
                  <option key={code}>{code}</option>
                ))}
              </select>
            </div>
            <p className="tb-conv__note tb-num">
              1 {cv.from} = {fmtNum(cv.unit, cv.unit < 1 ? 6 : 2)} {cv.to}
            </p>
            <Link className="tb-btn tb-btn--sun" href={c.seeAllHref} style={{ width: "100%" }}>
              {t(lang, "allRates")}
              <span className="tb-arrow">
                <Icon name="arrow" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= CALCULATOR ================= */

function Tabs({ items, active, onChange }: { items: { id: string; label: string }[]; active: string; onChange: (id: string) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<React.CSSProperties>({ opacity: 0 });
  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = wrap.current?.querySelector<HTMLButtonElement>("button.is-active");
      if (el) setPill({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight, opacity: 1 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    void document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [active, items]);
  return (
    <div className="tb-tabs" ref={wrap} role="tablist">
      <span className="tb-tabs__pill" style={pill} />
      {items.map((x) => (
        <button
          key={x.id}
          type="button"
          role="tab"
          aria-selected={x.id === active}
          className={x.id === active ? "is-active" : ""}
          onClick={() => onChange(x.id)}
        >
          {x.label}
        </button>
      ))}
    </div>
  );
}

export function Calculator({
  config,
  lang,
  resultDecor,
  decor,
}: {
  config: HomePageConfig;
  lang: Language;
  resultDecor?: ReactNode;
  /** artwork behind the whole section (naqsh) */
  decor?: ReactNode;
}) {
  const m = useCalcModel(config.calculator, lang);
  const shown = useTween(m.result);
  if (!config.calculator || !m.tabs.length) return null;
  const { range, labels } = m;
  const pct = (val: number, min: number, max: number) => `${(((val - min) / (max - min || 1)) * 100).toFixed(2)}%`;

  return (
    <section ref={m.sectionRef} className="tb-section tb-section--alt" id="hv1-calc">
      {decor}
      <div className="tb-container">
        <div className="tb-section__head">
          <div data-rv>
            <span className="tb-eyebrow">{t(lang, "calculator")}</span>
            <h2 className="tb-h2">
              {t(lang, "calcTitleA")} <span className="tb-accent">{t(lang, "calcTitleB")}</span>
            </h2>
          </div>
          <div data-rv style={vars({ "--i": 1 })}>
            <Tabs items={m.tabs} active={m.activeTab} onChange={m.setActiveTab} />
          </div>
        </div>

        <div className="tb-calc" data-rv>
          <div className="tb-calc__form">
            <div>
              <div className="tb-calc__label">
                <span>{labels.amount}</span>
                <output className="tb-num">
                  {fmtMoney(m.amount)} {t(lang, "sum")}
                </output>
              </div>
              <input
                type="range"
                className="tb-range"
                min={range.amountMin}
                max={range.amountMax}
                step={range.amountMax > 1e9 ? 10_000_000 : 1_000_000}
                value={m.amount}
                onChange={(e) => m.setAmount(Number(e.target.value))}
                aria-label={labels.amount}
                style={vars({ "--p": pct(m.amount, range.amountMin, range.amountMax) })}
              />
              <div className="tb-calc__scale">
                <span>{fmtShort(range.amountMin, lang)}</span>
                <span>{fmtShort(range.amountMax, lang)}</span>
              </div>
            </div>
            <div>
              <div className="tb-calc__label">
                <span>{labels.term}</span>
                <output className="tb-num">{termText(m.months, lang)}</output>
              </div>
              <input
                type="range"
                className="tb-range"
                min={range.termMin}
                max={range.termMax}
                step={1}
                value={m.months}
                onChange={(e) => m.setMonths(Number(e.target.value))}
                aria-label={labels.term}
                style={vars({ "--p": pct(m.months, range.termMin, range.termMax) })}
              />
              <div className="tb-calc__scale">
                <span>{termText(range.termMin, lang)}</span>
                <span>{termText(range.termMax, lang)}</span>
              </div>
            </div>
            {m.switches.length > 0 && (
              <div>
                <div className="tb-calc__label" style={{ marginBottom: 12 }}>
                  {labels.togglesTitle}
                </div>
                <div className="tb-switches">
                  {m.switches.map((sw) => (
                    <button key={sw.id} type="button" role="switch" aria-checked={sw.on} className="tb-switch" onClick={() => sw.set(!sw.on)}>
                      <span>{sw.label}</span>
                      <i />
                    </button>
                  ))}
                </div>
              </div>
            )}
            <span className="tb-badge tb-badge--brand" style={{ alignSelf: "flex-start", height: "auto", padding: "9px 14px", whiteSpace: "normal", lineHeight: 1.35 }}>
              {labels.ratePill}
            </span>
          </div>

          <div className="tb-calc__result">
            {resultDecor}
            <span style={{ opacity: 0.85 }}>{labels.result}</span>
            <div className="tb-calc__big" aria-live="polite">
              {fmtMoney(shown)}
            </div>
            <span style={{ opacity: 0.85, marginBottom: 28 }}>{t(lang, "sum")}</span>
            <div style={{ marginTop: "auto" }}>
              <div className="tb-calc__row">
                <span>{t(lang, "rate")}</span>
                <b>
                  {(m.rate * 100).toFixed(1).replace(".", ",")}% {t(lang, "perYear")}
                </b>
              </div>
              <div className="tb-calc__row">
                <span>{t(lang, "term")}</span>
                <b>{termText(m.months, lang)}</b>
              </div>
              <div className="tb-calc__row">
                <span>{labels.amountStat}</span>
                <b>
                  {fmtMoney(m.amount)} {t(lang, "sum")}
                </b>
              </div>
              <div className="tb-calc__cta">
                <Link className="tb-btn tb-btn--sun" href={m.catalogHref}>
                  {labels.primary}
                  <span className="tb-arrow">
                    <Icon name="arrow" />
                  </span>
                </Link>
              </div>
              {labels.disclaimer && <p className="tb-calc__note">{labels.disclaimer}</p>}
            </div>
          </div>
        </div>

        <SuggestRail
          title={t(lang, "alsoFits")}
          items={m.suggested.map((x) => ({
            id: x.id,
            href: x.href,
            title: x.title,
            badge: x.badge,
            stats: [
              { value: x.rate, label: t(lang, "rate") },
              { value: x.amount, label: labels.amountStat },
              { value: x.term, label: t(lang, "term") },
            ],
          }))}
        />
      </div>
    </section>
  );
}

/* ================= OFFERS ================= */

/** «Предложения для вас»: a horizontal slider — auto-advances, and moves by hand (swipe, drag, arrows). */
export function Offers({ offers, lang, decor }: { offers: HomeView["offers"]; lang: Language; decor?: ReactNode }) {
  const slides = offers.slides;
  const rail = useRail();
  if (!slides.length) return null;
  const tilt = tiltHandlers(12, 9);
  return (
    <section className="tb-section tb-section--deep tb-on-deep" id="hv1-offers">
      <div className="tb-offers__glow" aria-hidden />
      {decor}
      <div className="tb-container" style={{ position: "relative" }}>
        <div className="tb-section__head">
          <Heading eyebrow={t(lang, "offers")} title={offers.title} />
          {slides.length > 1 && (
            <div className="tb-head-actions" data-rv>
              <RailArrows onDeep prev={rail.prev} next={rail.next} labels={[t(lang, "prev"), t(lang, "next")]} />
            </div>
          )}
        </div>
        <RailTrack rail={rail} className="tb-offers" label={offers.title}>
          {slides.map((o) => (
            <Link key={o.id} href={o.href} className="tb-offer" {...tilt}>
              {o.image && <img src={o.image} alt="" loading="lazy" />}
              <div>
                {o.tag && <span className="tb-badge">{o.tag}</span>}
                <h3>{o.title}</h3>
              </div>
              {o.cta && (
                <span className="tb-btn tb-btn--glass" style={{ alignSelf: "flex-start" }}>
                  {o.cta}
                  <span className="tb-arrow">
                    <Icon name="arrow" />
                  </span>
                </span>
              )}
            </Link>
          ))}
        </RailTrack>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import Link from "next/link";
import { Crown, Users } from "lucide-react";
import type { HomePageConfig, Language } from "@/types/pageConfig";
import { pickText, useLang } from "@/hooks/useLang";
import { BACK_LABEL, COPY } from "./copy";
import VariantShell from "../VariantShell";
import { Products, Waves } from "../v1/Home01";
import { useHomeView } from "../shared/useHomeView";
import { Naqsh } from "../shared/Naqsh";
import { DolphinEmblem } from "../shared/Dolphin";
import { Icon } from "../shared/icons";
import { useReveal } from "../shared/motion";
import { splitAccent } from "../shared/text";
import { v1Display, v1Sans } from "../v1/font";
import "../v1/home01.css";
import "../v4/home04.css";
import "../v2/home02.css";
import "./soon.css";

type Variant = "family" | "premium";

/** What the section is preparing — short tags around the emblem (from the section's description). */
const PLANNED: Record<Variant, (lang: Language) => string[]> = {
  family: (lang) => [
    pickText(lang, "Совместные счета", "Umumiy hisoblar", "Joint accounts"),
    pickText(lang, "Детские карты", "Bolalar kartalari", "Kids cards"),
    pickText(lang, "Условия для близких", "Yaqinlar uchun shartlar", "Terms for loved ones"),
  ],
  premium: (lang) => [
    pickText(lang, "Персональный сервис", "Shaxsiy xizmat", "Private service"),
    pickText(lang, "Премиальные карты", "Premium kartalar", "Premium cards"),
    pickText(lang, "Привилегии", "Imtiyozlar", "Privileges"),
  ],
};

/**
 * /dlya-semi and /premium in the main page's design: the same frame (re-skinned header, footer with girih + dolphin),
 * a deep Trastpay-blue «coming soon» hero and, below it, the bank's products (the white section with the mandala).
 */
export default function SoonPage({ variant, initialConfig }: { variant: Variant; initialConfig: HomePageConfig | null }) {
  return (
    <VariantShell
      initialConfig={initialConfig}
      section={variant}
      theme={`hvh4 hvh4-deep ${v1Display.variable} ${v1Sans.variable}`}
      footerDecor={
        <>
          <Naqsh kind="girih" side="left" className="nq--footer" />
          <DolphinEmblem className="de--footer" />
        </>
      }
    >
      {(config) => <Soon variant={variant} config={config} />}
    </VariantShell>
  );
}

function Soon({ variant, config }: { variant: Variant; config: HomePageConfig }) {
  const lang = useLang();
  const v = useHomeView(config, lang);
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  const c = COPY[variant];
  const title = c.title[lang] || c.title.ru;
  const { head, tail } = splitAccent(title);
  const premium = variant === "premium";

  return (
    <div ref={root} className={`hv1 hv4 hv4-deep sn sn--${variant} ${v1Display.variable} ${v1Sans.variable}`}>
      <section className="tb-hero tb-on-deep sn-hero">
        <Waves tone="blue" />
        <div className="tb-hero__glow" aria-hidden />
        <Naqsh kind="girih" side="left" size="lg" className="nq--on-deep" />
        <div className="tb-container">
          <div className="sn-hero__grid">
            <div className="sn-hero__main">
              <span className="tb-eyebrow">{c.badge[lang] || c.badge.ru}</span>
              <h1 className="sn-hero__title">
                {head ? `${head} ` : null}
                <em>{tail}</em>
              </h1>
              <p className="sn-hero__status">
                <span className="sn-dot" aria-hidden />
                {c.emptyTitle[lang] || c.emptyTitle.ru}
              </p>
              <p className="sn-hero__lead">{c.description[lang] || c.description.ru}</p>
              <div className="sn-hero__cta">
                <Link className="tb-btn tb-btn--sun tb-btn--lg" href="/">
                  <Icon name="arrowL" />
                  {BACK_LABEL[lang] || BACK_LABEL.ru}
                </Link>
                <Link className="tb-btn tb-btn--glass tb-btn--lg" href={c.secondaryHref}>
                  {c.secondaryLabel[lang] || c.secondaryLabel.ru}
                  <span className="tb-arrow">
                    <Icon name="arrow" />
                  </span>
                </Link>
              </div>
            </div>

            <div className="sn-stage" aria-hidden>
              <span className="sn-orbit sn-orbit--a" />
              <span className="sn-orbit sn-orbit--b" />
              <span className="sn-orbit sn-orbit--c" />
              <div className="sn-core">{premium ? <Crown size={54} strokeWidth={1.6} /> : <Users size={54} strokeWidth={1.6} />}</div>
              {PLANNED[variant](lang).map((x, i) => (
                <span key={x} className={`sn-chip sn-chip--${i}`}>
                  <i />
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Products v={v} lang={lang} decor={<Naqsh kind="mandala" tone="half" side="right" />} />
    </div>
  );
}

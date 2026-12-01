"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { HomePageConfig, Language } from "@/types/pageConfig";
import type { TariffAudience, TariffsAudienceContent, TariffsAudienceView, TariffsPageConfig } from "@/types/tariffs";
import { pickText, useLang } from "@/hooks/useLang";
import { useTariffsPageConfig } from "@/hooks/useTariffsPageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { TrastbankError } from "@/components/PageStatus";
import VariantShell from "../VariantShell";
import { Heading, Waves } from "../v1/Home01";
import { Naqsh } from "../shared/Naqsh";
import { DolphinEmblem } from "../shared/Dolphin";
import { Icon } from "../shared/icons";
import { useReveal } from "../shared/motion";
import { pad2, splitAccent, vars } from "../shared/text";
import { v1Display, v1Sans } from "../v1/font";
import "../v1/home01.css";
import "../v4/home04.css";
import "../v2/home02.css";
import "./tarify.css";

/**
 * /tarify in the main page's design: the same frame (re-skinned header, footer with girih + dolphin), the deep
 * Trastpay-blue hero with waves and the white section with the half mandala. Content = the CMS tariffs config.
 */
export default function TarifyPage({
  initialConfig,
  initialTariffs,
}: {
  initialConfig: HomePageConfig | null;
  initialTariffs: TariffsPageConfig | null;
}) {
  return (
    <VariantShell
      initialConfig={initialConfig}
      section="tariffs"
      theme={`hvh4 hvh4-deep ${v1Display.variable} ${v1Sans.variable}`}
      footerDecor={
        <>
          <Naqsh kind="girih" side="left" className="nq--footer" />
          <DolphinEmblem className="de--footer" />
        </>
      }
    >
      {() => <Tariffs initialConfig={initialTariffs} />}
    </VariantShell>
  );
}

/** CMS tariffs content of one audience in the current language. */
function resolveAudience(data: TariffsAudienceContent, lang: Language): TariffsAudienceView {
  return {
    title: getLocalizedText(data.title, lang),
    description: getLocalizedText(data.description, lang),
    quickLinksTitle: getLocalizedText(data.quickLinksTitle, lang),
    sectionTitle: getLocalizedText(data.sectionTitle, lang),
    sectionHint: getLocalizedText(data.sectionHint, lang),
    quickLinks: data.quickLinks.map((link) => ({ id: link.id, label: getLocalizedText(link.label, lang), href: link.href })),
    cards: data.cards.map((card) => ({ id: card.id, title: getLocalizedText(card.title, lang), href: card.href })),
  };
}

const AUDIENCES: { id: TariffAudience; label: (lang: Language) => string }[] = [
  { id: "individual", label: (lang) => pickText(lang, "Физ. лицам", "Jismoniy shaxslarga", "Individuals") },
  { id: "corporate", label: (lang) => pickText(lang, "Юр. лицам", "Yuridik shaxslarga", "Businesses") },
];

function Tariffs({ initialConfig }: { initialConfig: TariffsPageConfig | null }) {
  const lang = useLang();
  const root = useRef<HTMLDivElement>(null);
  const { config, loading, refetch } = useTariffsPageConfig(initialConfig);
  const [audience, setAudience] = useState<TariffAudience>("individual");
  useReveal(root);

  const content = useMemo(() => (config ? resolveAudience(config[audience], lang) : null), [config, audience, lang]);
  const more = config ? getLocalizedText(config.detailLinkLabel, lang) : "";
  const { head, tail } = splitAccent(content?.title ?? "");
  const at = AUDIENCES.findIndex((a) => a.id === audience);
  // texts of the other audience / language replay their entrance
  const k = `${audience}-${lang}`;

  return (
    <div ref={root} className={`hv1 hv4 hv4-deep tf ${v1Display.variable} ${v1Sans.variable}`}>
      <section className="tb-hero tb-on-deep tf-hero">
        <Waves tone="blue" />
        <div className="tb-hero__glow" aria-hidden />
        <Naqsh kind="girih" side="right" size="lg" className="nq--on-deep" />
        <div className="tb-container">
          {!content ? (
            <div className="tf-hero__grid">
              {loading ? (
                <div className="tf-skel" aria-hidden>
                  <i />
                  <i />
                  <i />
                </div>
              ) : (
                <TrastbankError onRetry={refetch} />
              )}
            </div>
          ) : (
            <div className="tf-hero__grid">
              <div className="tf-hero__main">
                <span className="tb-eyebrow">{pickText(lang, "Тарифы", "Tariflar", "Tariffs")}</span>
                <div
                  className="tf-seg"
                  role="tablist"
                  aria-label={pickText(lang, "Тип клиента", "Mijoz turi", "Client type")}
                  style={vars({ "--x": at })}
                >
                  <span className="tf-seg__pill" aria-hidden />
                  {AUDIENCES.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      role="tab"
                      aria-selected={a.id === audience}
                      className={`tf-seg__btn${a.id === audience ? " is-active" : ""}`}
                      onClick={() => setAudience(a.id)}
                    >
                      {a.label(lang)}
                    </button>
                  ))}
                </div>
                <h1 key={`t-${k}`} className="tf-hero__title">
                  {head} <em>{tail}</em>
                </h1>
                {content.description && (
                  <p key={`d-${k}`} className="tf-hero__lead">
                    {content.description}
                  </p>
                )}
              </div>

              {content.quickLinks.length > 0 && (
                <aside key={`l-${k}`} className="tf-links">
                  <h2>{content.quickLinksTitle}</h2>
                  <ul>
                    {content.quickLinks.map((l, i) => (
                      <li key={l.id}>
                        <Link href={l.href} className="tf-links__item">
                          <span className="tf-links__num">{pad2(i + 1)}</span>
                          {/* the CMS labels end with their own «↗» — the row has its arrow icon */}
                          <span>{l.label.replace(/\s*[↗→]\s*$/u, "")}</span>
                          <Icon name="arrowUR" size={18} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          )}
        </div>
      </section>

      {content && content.cards.length > 0 && (
        <section className="tb-section tb-section--alt tf-cards" id="tf-cards">
          <Naqsh kind="mandala" tone="half" side="right" />
          <div className="tb-container">
            <div className="tb-section__head">
              <Heading eyebrow={pickText(lang, "Документы · PDF", "Hujjatlar · PDF", "Documents · PDF")} title={content.sectionTitle} />
              {content.sectionHint && (
                <p className="tb-lead" data-rv style={vars({ "--i": 1 })}>
                  {content.sectionHint}
                </p>
              )}
            </div>
            <div key={k} className="tf-grid">
              {content.cards.map((c, i) => {
                const external = c.href.startsWith("http");
                return (
                  <Link
                    key={c.id}
                    href={c.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="tf-card"
                    data-rv
                    style={vars({ "--i": i % 3 })}
                  >
                    <span className="tf-card__doc">
                      <Icon name="doc" size={22} />
                    </span>
                    <span className="tf-card__num">{pad2(i + 1)}</span>
                    <span className="tb-tile__go">
                      <Icon name="arrowUR" />
                    </span>
                    <h3>{c.title}</h3>
                    {more && <span className="tf-card__more">{more}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

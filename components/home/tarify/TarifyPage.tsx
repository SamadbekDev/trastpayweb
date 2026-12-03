"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { HomePageConfig, Language } from "@/types/pageConfig";
import type { TariffAudience, TariffsAudienceContent, TariffsAudienceView, TariffsPageConfig } from "@/types/tariffs";
import { pickText, useLang } from "@/hooks/useLang";
import { useTariffsPageConfig } from "@/hooks/useTariffsPageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import { TrastbankError } from "@/components/PageStatus";
import PageShell from "../PageShell";
import { Heading, Waves } from "../sections";
import { Naqsh } from "../shared/Naqsh";
import { Icon } from "../shared/icons";
import { useReveal } from "../shared/motion";
import { splitAccent, vars } from "../shared/text";
import { fontVars } from "../font";
import "./tarify.css";

/**
 * /tarify in the main page's design: the same frame (PageShell), the deep Trastpay-blue hero with waves and the white
 * section with the half mandala. Content = the CMS tariffs config.
 */
export default function TarifyPage({
  initialConfig,
  initialTariffs,
}: {
  initialConfig: HomePageConfig | null;
  initialTariffs: TariffsPageConfig | null;
}) {
  return (
    <PageShell initialConfig={initialConfig} section="tariffs">
      {() => <Tariffs initialConfig={initialTariffs} />}
    </PageShell>
  );
}

const STATIC_AUDIENCE_COPY: Record<
  TariffAudience,
  {
    description: Record<Language, string>;
    quickLinksTitle: Record<Language, string>;
    quickLinks: { id: string; label: Record<Language, string>; href: string }[];
    sectionTitle: Record<Language, string>;
    sectionHint: Record<Language, string>;
  }
> = {
  individual: {
    description: {
      ru: "Актуальные тарифы на банковские карты, переводы, сейфовые ячейки и обслуживание частных клиентов.",
      uz: "Bank kartalari, o‘tkazmalar, seyf katakchalari va jismoniy shaxslarga xizmat ko‘rsatish bo‘yicha amaldagi tariflar.",
      en: "Current tariffs for bank cards, transfers, safe-deposit boxes, and individual banking services.",
    },
    quickLinksTitle: {
      ru: "Быстрые переходы",
      uz: "Tezkor havolalar",
      en: "Quick links",
    },
    quickLinks: [
      { id: "ql-cards", label: { ru: "Банковские карты", uz: "Bank kartalari", en: "Bank cards" }, href: "/karty" },
      { id: "ql-deposits", label: { ru: "Вклады и счета", uz: "Omonatlar va hisoblar", en: "Deposits & accounts" }, href: "/vklady" },
      { id: "ql-transfers", label: { ru: "Денежные переводы", uz: "Pul o‘tkazmalari", en: "Money transfers" }, href: "/perevody" },
      { id: "ql-offices", label: { ru: "Офисы и банкоматы", uz: "Ofislar va bankomatlar", en: "Offices & ATMs" }, href: "/filialy" },
    ],
    sectionTitle: {
      ru: "Тарифы и документы",
      uz: "Tariflar va hujjatlar",
      en: "Tariffs & documents",
    },
    sectionHint: {
      ru: "Действующие тарифные сборники в формате PDF.",
      uz: "Amaldagi tarif to‘plamlari PDF formatida.",
      en: "Current tariff schedules in PDF format.",
    },
  },
  corporate: {
    description: {
      ru: "Тарифы на расчётно-кассовое обслуживание, корпоративные карты, ВЭД и дистанционное банковское обслуживание.",
      uz: "Hisob-kitob va kassa xizmatlari, korporativ kartalar, tashqi iqtisodiy faoliyat va masofaviy bank xizmatlari tariflari.",
      en: "Tariffs for cash and settlement services, corporate cards, FX operations, and digital banking.",
    },
    quickLinksTitle: {
      ru: "Быстрые переходы",
      uz: "Tezkor havolalar",
      en: "Quick links",
    },
    quickLinks: [
      { id: "ql-biz", label: { ru: "Корпоративным клиентам", uz: "Korporativ mijozlarga", en: "Corporate clients" }, href: "/biznes" },
      { id: "ql-credits", label: { ru: "Кредиты для бизнеса", uz: "Biznes uchun kreditlar", en: "Business loans" }, href: "/biznes/kredity" },
      { id: "ql-blanks", label: { ru: "Бланки и договоры", uz: "Blankalar va shartnomalar", en: "Forms & agreements" }, href: "/blanki" },
      { id: "ql-contacts", label: { ru: "Контакты и реквизиты", uz: "Aloqa va rekvizitlar", en: "Contacts & requisites" }, href: "/kontakty" },
    ],
    sectionTitle: {
      ru: "Тарифы и документы",
      uz: "Tariflar va hujjatlar",
      en: "Tariffs & documents",
    },
    sectionHint: {
      ru: "Действующие тарифные сборники для юридических лиц и ИП.",
      uz: "Yuridik shaxslar va YaTT uchun amaldagi tarif to‘plamlari.",
      en: "Current tariff schedules for corporate clients and sole proprietors.",
    },
  },
};

/** One audience in the current language: title and documents from the CMS, the other texts are static. */
function resolveAudience(data: TariffsAudienceContent, audience: TariffAudience, lang: Language): TariffsAudienceView {
  const copy = STATIC_AUDIENCE_COPY[audience];
  return {
    title: getLocalizedText(data.title, lang),
    description: copy.description[lang],
    quickLinksTitle: copy.quickLinksTitle[lang],
    sectionTitle: copy.sectionTitle[lang],
    sectionHint: copy.sectionHint[lang],
    quickLinks: copy.quickLinks.map((link) => ({ id: link.id, label: link.label[lang], href: link.href })),
    cards: (data.cards ?? [])
      .filter((card) => card.href?.trim())
      .map((card) => ({ id: card.id, title: getLocalizedText(card.title, lang), href: getMediaUrl(card.href, card.href) })),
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

  const content = useMemo(() => (config ? resolveAudience(config[audience], audience, lang) : null), [config, audience, lang]);
  const more = pickText(lang, "Открыть PDF", "PDF ni ochish", "Open PDF");
  const { head, tail } = splitAccent(content?.title ?? "");
  const at = AUDIENCES.findIndex((a) => a.id === audience);
  // texts of the other audience / language replay their entrance
  const k = `${audience}-${lang}`;

  return (
    <div ref={root} className={`hv1 hv4 hv4-deep tf ${fontVars}`}>
      <section className="tb-hero tb-on-deep tf-hero">
        <Waves />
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
                    {content.quickLinks.map((l) => (
                      <li key={l.id}>
                        <Link href={l.href} className="tf-links__item">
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
          <Naqsh kind="mandala" side="right" />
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

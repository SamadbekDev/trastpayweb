"use client";
/* eslint-disable @next/next/no-img-element -- CMS media, same as the rest of the home design (unoptimized) */

import { Fragment, useMemo, useState, type ReactNode } from "react";
import { CardGrid, Checks, Chips, DocList, Faq, HeroFacts, Icon, PageHero, PageSection, Segmented, SmartLink, TileCard, vars } from "@/components/home/page/kit";
import { CardStats } from "@/components/home/page/ProductCatalog";
import { pickText, useLang } from "@/hooks/useLang";
import type { I18nText } from "@/types/pageConfig";
import type { TransferInfoTab, TransferSystemFilter, TransfersPageConfig } from "@/types/transfers";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import { SharedAppDownload } from "@/components/home/AppDownload";

/** /perevody body in the main page's design (kit hero + sections); rendered inside PageShell + PageRoot. */
export default function TransfersPageView({ config: data }: { config: TransfersPageConfig }) {
  const lang = useLang();
  const t = (v?: I18nText | string | null) => getLocalizedText(v, lang);
  const [filter, setFilter] = useState<TransferSystemFilter>("all");
  const [infoTab, setInfoTab] = useState<TransferInfoTab>(data.info?.tabs?.[0]?.id ?? "receive");
  const [allFaq, setAllFaq] = useState(false);

  const systems = useMemo(() => (data.systems ?? []).filter((s) => filter === "all" || s.filter?.includes(filter)), [data.systems, filter]);
  const heroImage = data.hero?.visualImage ? getMediaUrl(data.hero.visualImage, "") : "";
  const howImage = data.howToSend?.image ? getMediaUrl(data.howToSend.image, "") : "";
  const facts = data.conditions?.facts ?? [];
  const faq = data.faq?.items ?? [];
  const panel = data.info?.panels?.[infoTab];
  const rows = (data.tariffs?.rows ?? []).map((r) => (Array.isArray(r) ? r : r.cells));

  const L = {
    filters: [
      { id: "all" as const, label: pickText(lang, "Все системы", "Barcha tizimlar", "All systems") },
      { id: "cis" as const, label: pickText(lang, "Россия и СНГ", "Rossiya va MDH", "Russia & CIS") },
      { id: "world" as const, label: pickText(lang, "Весь мир", "Butun dunyo", "Worldwide") },
    ],
    speed: pickText(lang, "Скорость", "Tezlik", "Speed"),
    currency: pickText(lang, "Валюта", "Valyuta", "Currency"),
    geo: pickText(lang, "География", "Geografiya", "Geography"),
    fee: pickText(lang, "Комиссия", "Komissiya", "Fee"),
    details: pickText(lang, "Подробнее", "Batafsil", "Details"),
  };

  /* sections in reading order; white / alt alternate over the rendered ones */
  const sections: { key: string; node: (alt: boolean) => ReactNode }[] = [];
  const add = (key: string, when: unknown, node: (alt: boolean) => ReactNode) => {
    if (when) sections.push({ key, node });
  };

  add("benefits", data.benefits?.items?.length, (alt) => (
    <PageSection alt={alt} eyebrow={pickText(lang, "Преимущества", "Afzalliklar", "Benefits")} title={t(data.benefits.title)}>
      <CardGrid cols={data.benefits.items.length === 4 ? 4 : 3}>
        {data.benefits.items.map((b, i) => (
          <TileCard key={b.id ?? i} index={i} icon={["pin", "shield", "clock", "globe"][i % 4]} title={t(b.title)} text={t(b.text)} />
        ))}
      </CardGrid>
      {t(data.note) ? (
        <p className="pg-note" style={{ marginTop: 18 }}>
          {t(data.note)}
        </p>
      ) : null}
    </PageSection>
  ));

  add("where", data.where?.items?.length || data.choose?.items?.length, (alt) => (
    <PageSection alt={alt} side="left" tight>
      <div className="tf-grid tf-grid--2" style={{ alignItems: "stretch" }}>
        {data.where?.items?.length ? (
          <div className="pg-panel" data-rv>
            <h3 className="pg-panel__title">{t(data.where.title)}</h3>
            <Checks items={data.where.items.map(t).filter(Boolean)} />
          </div>
        ) : null}
        {data.choose?.items?.length ? (
          <div className="pg-panel" data-rv style={vars({ "--i": 1 })}>
            <h3 className="pg-panel__title">{t(data.choose.title)}</h3>
            <Checks items={data.choose.items.map(t).filter(Boolean)} />
          </div>
        ) : null}
      </div>
    </PageSection>
  ));

  add("how", data.howToSend?.steps?.length, (alt) => (
    <PageSection
      alt={alt}
      eyebrow={pickText(lang, "Пошагово", "Bosqichma-bosqich", "Step by step")}
      title={t(data.howToSend.title)}
      lead={t(data.howToSend.subtitle) || undefined}
      actions={
        t(data.howToSend.cta) ? (
          <SmartLink href={data.howToSend.ctaHref || "/filialy"} className="tb-btn tb-btn--brand">
            {t(data.howToSend.cta)}
            <Icon name="arrow" className="tb-arrow" />
          </SmartLink>
        ) : undefined
      }
    >
      <div className={howImage ? "tf-grid tf-grid--2" : undefined} style={{ alignItems: "stretch" }}>
        <ol className="pg-steps" style={howImage ? { gridTemplateColumns: "1fr" } : undefined} data-rv>
          {data.howToSend.steps.map((s, i) => (
            <li key={s.id ?? i}>
              <b>{t(s.title)}</b>
              {t(s.text) ? <p>{t(s.text)}</p> : null}
              {t(s.link) && s.href ? (
                <SmartLink href={s.href} className="tf-card__more" style={{ display: "inline-block", marginTop: 10 }}>
                  {t(s.link)}
                </SmartLink>
              ) : null}
            </li>
          ))}
        </ol>
        {howImage ? (
          <div className="pg-panel" data-rv style={{ ...vars({ "--i": 1 }), padding: 0, overflow: "hidden", minHeight: 320 }}>
            <img src={howImage} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        ) : null}
      </div>
    </PageSection>
  ));

  add("systems", data.systems?.length, (alt) => (
    <PageSection
      id="systems"
      alt={alt}
      side="left"
      eyebrow={pickText(lang, "Системы переводов", "O‘tkazma tizimlari", "Transfer systems")}
      title={t(data.systemsTitle)}
      lead={t(data.systemsSubtitle) || undefined}
      actions={<Segmented light items={L.filters} active={filter} onChange={setFilter} label={t(data.systemsTitle)} />}
    >
      <CardGrid k={filter}>
        {systems.map((s, i) => (
          <TileCard
            key={s.id}
            index={i}
            icon="swap"
            href={s.href && s.href !== "#" ? s.href : undefined}
            title={s.name}
            text={
              <span className="tb-badge" style={s.tagTone === "blue" ? undefined : { background: "var(--surface-050)", color: "var(--ink-600)" }}>
                {t(s.tag)}
              </span>
            }
            more={s.href && s.href !== "#" ? L.details : undefined}
          >
            <CardStats
              items={[
                { value: t(s.speed), label: L.speed },
                { value: t(s.commission), label: L.fee },
                { value: t(s.currency), label: L.currency },
              ]}
            />
            {t(s.geography) ? (
              <p className="tf-card__text" style={{ marginTop: 12 }}>
                {L.geo}: {t(s.geography)}
              </p>
            ) : null}
          </TileCard>
        ))}
      </CardGrid>
    </PageSection>
  ));

  add("info", data.info?.tabs?.length, (alt) => (
    <PageSection
      id="info"
      alt={alt}
      eyebrow={pickText(lang, "Информация", "Ma’lumot", "Information")}
      title={t(data.info.title)}
      actions={<Chips light items={data.info.tabs.map((x) => ({ id: x.id, label: t(x.label) }))} active={infoTab} onChange={setInfoTab} label={t(data.info.title)} />}
    >
      <div key={infoTab} className="pg-panel" data-rv>
        {t(panel?.title) ? <h3 className="pg-panel__title">{t(panel?.title)}</h3> : null}
        <Checks items={(panel?.items ?? []).map(t).filter(Boolean)} />
      </div>
    </PageSection>
  ));

  add("tariffs", rows.length, (alt) => (
    <PageSection id="tariffs" alt={alt} side="left" eyebrow={pickText(lang, "Тарифы", "Tariflar", "Fees")} title={t(data.tariffs.title)} lead={t(data.tariffs.subtitle) || undefined}>
      <div className="pg-stack">
        <div className="pg-panel pg-prose" data-rv>
          {t(data.tariffs.cardTitle) ? <h3 className="pg-panel__title">{t(data.tariffs.cardTitle)}</h3> : null}
          {t(data.tariffs.cardSubtitle) ? <p>{t(data.tariffs.cardSubtitle)}</p> : null}
          <div className="pg-table-wrap">
            <table>
              <thead>
                <tr>
                  {data.tariffs.columns.map((c, i) => (
                    <th key={i}>{t(c)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((cell, ci) => (
                      <td key={ci}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {t(data.tariffs.footnote) ? <p className="pg-note">{t(data.tariffs.footnote)}</p> : null}
        </div>
        {t(data.tariffs.warning) ? <p className="pg-note">{t(data.tariffs.warning)}</p> : null}
        {t(data.tariffs.docTitle) && data.tariffs.docHref ? (
          <DocList items={[{ title: t(data.tariffs.docTitle), meta: t(data.tariffs.docMeta) || undefined, href: data.tariffs.docHref }]} />
        ) : null}
      </div>
    </PageSection>
  ));

  add("faq", faq.length, (alt) => (
    <PageSection id="faq" alt={alt} eyebrow="FAQ" title={t(data.faq.title)}>
      <Faq items={(allFaq ? faq : faq.slice(0, 6)).map((f) => ({ q: t(f.q), a: t(f.a) }))} />
      {!allFaq && faq.length > 6 ? (
        <div style={{ marginTop: 24 }}>
          <button type="button" className="tb-btn tb-btn--ghost" onClick={() => setAllFaq(true)}>
            {pickText(lang, "Показать все вопросы", "Barcha savollar", "Show all questions")}
          </button>
        </div>
      ) : null}
    </PageSection>
  ));

  // the main page's «download the app» block, content from the shared CMS app banner (same on every page)
  add("app", true, (alt) => (
    <SharedAppDownload alt={alt} />
  ));

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: pickText(lang, "Главная", "Bosh sahifa", "Home"), href: "/" }, { label: t(data.hero?.title) }]}
        eyebrow={pickText(lang, "Денежные переводы", "Pul o‘tkazmalari", "Money transfers")}
        title={t(data.hero?.title)}
        lead={t(data.hero?.subtitle)}
        cta={
          t(data.hero?.cta) ? (
            <SmartLink href={data.hero?.ctaHref || "/filialy"} className="tb-btn tb-btn--sun">
              {t(data.hero?.cta)}
              <Icon name="arrow" className="tb-arrow" />
            </SmartLink>
          ) : undefined
        }
        aside={
          facts.length ? (
            <HeroFacts k={lang} title={t(data.conditions?.title) || undefined} items={facts.map((f) => ({ value: t(f.value), label: t(f.label) }))} />
          ) : heroImage ? (
            <aside className="tf-links pg-hero-media">
              <img src={heroImage} alt="" />
            </aside>
          ) : undefined
        }
      />
      {sections.map((s, i) => (
        <Fragment key={s.key}>{s.node(i % 2 === 1)}</Fragment>
      ))}
    </>
  );
}

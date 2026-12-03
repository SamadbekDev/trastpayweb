"use client";

import Link from "next/link";
import { usePageSection } from "@/components/content/PageSectionData";
import { invHref } from "@/data/investorsNav";
import { CardGrid, HeroFacts, Icon, PageHero, PageSection, Rows, TileCard, vars } from "@/components/home/page/kit";
import { useInvTexts } from "./useInvTexts";

/**
 * «Акционерам и инвесторам» — overview page in the main page's design (rendered inside PageShell + PageRoot).
 * Every text comes from the CMS (`investors.overview`, `investors.ui`) in the current language.
 */

function More({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="tf-card__more" style={{ display: "inline-block", marginTop: 16 }}>
      {children} →
    </Link>
  );
}

/** conic-gradient stops for the capital split (any number of parts, from 12 o'clock clockwise). */
function splitGradient(parts: { color: string; pct: number }[]) {
  let at = 0;
  const stops = parts.map((p) => {
    const from = at;
    at += p.pct;
    return `${p.color} ${from}% ${at}%`;
  });
  return stops.length ? `conic-gradient(${stops.join(", ")})` : "#E6E8EC";
}

function Donut() {
  const split = usePageSection("investors").capitalSplit;
  return (
    <div
      aria-hidden
      style={{
        position: "relative",
        width: 160,
        height: 160,
        flexShrink: 0,
        borderRadius: "50%",
        background: splitGradient(split),
      }}
    >
      <div style={{ position: "absolute", inset: 30, borderRadius: "50%", background: "var(--surface-000, #fff)" }} />
    </div>
  );
}

function MiniBars() {
  const bars = usePageSection("investors").dividendBars;
  const scale = 120 / Math.max(1, ...bars.map((b) => b.value));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 28, height: 168, padding: "0 12px 24px" }}>
      {bars.map((b) => (
        <div key={b.id} style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", width: 72 }}>
          <span style={{ marginBottom: 8, fontSize: 12, fontWeight: 600 }}>{b.value.toLocaleString("ru-RU")}</span>
          <div
            style={{
              width: "100%",
              borderRadius: "6px 6px 0 0",
              background: b.active ? "var(--brand-500, #2D6EE3)" : "#B7CBF4",
              height: Math.max(Math.round(b.value * scale), 4),
            }}
          />
          <span style={{ position: "absolute", bottom: -22, fontSize: 12, color: "var(--ink-600)" }}>{b.year}</span>
        </div>
      ))}
    </div>
  );
}

export default function InvestorsOverview() {
  const { capitalSplit, facts, meetings } = usePageSection("investors");
  const { ui, overview: o } = useInvTexts();
  // texts are added to the stored content by dashboard-api on start; until then there is nothing to show
  if (!o) return null;
  /** The newest material facts / meetings (both lists are kept newest first in the CMS). */
  const factRows = facts.slice(0, 4);
  const meetingRows = meetings.slice(0, 3);
  return (
    <>
      <PageHero
        crumbs={[{ label: ui.home, href: "/" }, { label: ui.sectionTitle }]}
        eyebrow={o.eyebrow}
        title={o.title}
        lead={o.lead}
        cta={
          <>
            <Link href={invHref("finansovaya-otchetnost")} className="tb-btn tb-btn--sun">
              {o.primaryCta}
              <Icon name="arrow" className="tb-arrow" />
            </Link>
            <Link href="#razdely" className="tb-btn tb-btn--ghost">
              {o.secondaryCta}
            </Link>
          </>
        }
        aside={<HeroFacts items={o.kpi} />}
      />

      {o.groups.map((g, gi) => (
        <PageSection
          key={g.id}
          id={gi === 0 ? "razdely" : undefined}
          alt={gi % 2 === 1}
          side={gi % 2 ? "left" : "right"}
          tight={gi > 0}
          eyebrow={gi === 0 ? o.sectionsEyebrow : o.groupsEyebrow}
          title={g.title}
          lead={gi === 0 ? o.sectionsLead : undefined}
        >
          <CardGrid cols={g.cards.length >= 4 ? 4 : 2}>
            {g.cards.map((c, i) => (
              <TileCard key={c.id} index={i} icon={c.icon} href={invHref(c.slug)} title={c.title} text={c.text} />
            ))}
          </CardGrid>
        </PageSection>
      ))}

      <PageSection alt side="left" eyebrow={o.finEyebrow} title={o.finTitle} lead={o.finLead}>
        <div className="tf-grid tf-grid--4">
          {o.finKpi.map((k, i) => (
            <div key={k.id} className="tf-card" data-rv style={vars({ "--i": i })}>
              <span className="tf-card__num">{k.label}</span>
              <h3>{k.value || "—"}</h3>
              <p className="tf-card__text">{o.finSource}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow={o.reportsEyebrow}
        title={o.reportsTitle}
        actions={
          <Link href={invHref("finansovaya-otchetnost")} className="tb-btn tb-btn--ghost">
            {o.reportsAll}
            <Icon name="arrow" className="tb-arrow" />
          </Link>
        }
      >
        <CardGrid>
          {o.reports.map((r, i) => (
            <TileCard key={r.id} index={i} icon="doc" href={r.href || invHref("finansovaya-otchetnost")} title={r.title} text={r.meta} more={o.reportsMore}>
              <span className="tf-card__meta">
                <span className="tb-badge">{r.badge}</span>
              </span>
            </TileCard>
          ))}
        </CardGrid>
      </PageSection>

      <PageSection alt side="left" eyebrow={o.capitalEyebrow} title={o.capitalTitle}>
        <div className="tf-grid tf-grid--2" style={{ alignItems: "stretch" }}>
          <div className="pg-panel" data-rv>
            <h3 className="pg-panel__title">{o.capitalPanel}</h3>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 28 }}>
              <Donut />
              <div style={{ flex: "1 1 200px", minWidth: 0 }}>
                <Rows
                  rows={capitalSplit.map((p) => ({
                    key: p.id,
                    label: (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                        <span style={{ width: 10, height: 10, borderRadius: "50%", background: p.color }} />
                        {p.label}
                      </span>
                    ),
                    value: p.text,
                  }))}
                />
                {o.capitalNote && (
                  <p className="pg-note" style={{ marginTop: 12 }}>
                    {o.capitalNote}
                  </p>
                )}
              </div>
            </div>
            <More href={invHref("struktura-kapitala")}>{o.capitalMore}</More>
          </div>
          <div className="pg-panel" data-rv style={vars({ "--i": 1 })}>
            <h3 className="pg-panel__title">{o.dividendsPanel}</h3>
            <p className="tb-lead">{o.dividendsLead}</p>
            <MiniBars />
            <More href={invHref("dividendy")}>{o.dividendsMore}</More>
          </div>
        </div>
      </PageSection>

      <PageSection eyebrow={o.eventsEyebrow} title={o.eventsTitle}>
        <div className="tf-grid tf-grid--2" style={{ alignItems: "stretch" }}>
          <div className="pg-panel" data-rv>
            <h3 className="pg-panel__title">{o.meetingsPanel}</h3>
            <Rows rows={meetingRows.map((m) => ({ key: m.id, label: m.published, value: m.title }))} />
            <More href={invHref("obshchie-sobraniya")}>{o.meetingsMore}</More>
          </div>
          <div className="pg-panel" data-rv style={vars({ "--i": 1 })}>
            <h3 className="pg-panel__title">{o.disclosurePanel}</h3>
            <Rows rows={factRows.map((f) => ({ key: f.id, label: <span className="tb-badge">{f.code}</span>, value: f.title }))} />
            <More href={invHref("sushchestvennye-fakty")}>{o.disclosureMore}</More>
          </div>
        </div>
      </PageSection>

      <PageSection
        alt
        side="left"
        eyebrow={o.hotlineEyebrow}
        title={o.hotlineTitle}
        lead={o.hotlineLead}
        actions={
          <>
            {o.hotlineHref && (
              <a href={o.hotlineHref} className="tb-btn tb-btn--brand">
                {o.callCta}
                <Icon name="phone" className="tb-arrow" />
              </a>
            )}
            <Link href={invHref("goryachaya-liniya")} className="tb-btn tb-btn--ghost">
              {o.askCta}
            </Link>
          </>
        }
      >
        {null}
      </PageSection>
    </>
  );
}

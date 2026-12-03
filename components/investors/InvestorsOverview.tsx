"use client";

import Link from "next/link";
import { usePageSection } from "@/components/content/PageSectionData";
import { invHref } from "@/data/investorsNav";
import { CardGrid, HeroFacts, Icon, PageHero, PageSection, Rows, TileCard, vars } from "@/components/home/page/kit";

/** «Акционерам и инвесторам» — overview page in the main page's design (rendered inside PageShell + PageRoot). */

const KPI = [
  { value: "1 000,25 млрд", label: "уставный капитал, сум" },
  { value: "912+", label: "акционеров" },
  { value: "38,31 / 61,69%", label: "юрлица / физлица" },
  { value: "B+ / B", label: "рейтинг S&P, «Стабильный»" },
  { value: "9", label: "членов Наблюдательного совета" },
  { value: "Пн–Пт 9–18", label: "горячая линия для акционеров" },
];

type GroupCard = { slug: string; title: string; text: string; icon: string };

const GROUPS: { title: string; cards: GroupCard[] }[] = [
  {
    title: "Финансовые результаты",
    cards: [
      { slug: "finansovaya-otchetnost", title: "Финансовая отчётность и аудит", text: "Годовой аудит и промежуточная отчётность", icon: "doc" },
      { slug: "otchety-emitenta", title: "Отчёты эмитента", text: "Годовые и квартальные отчёты", icon: "doc" },
    ],
  },
  {
    title: "Акции и капитал",
    cards: [
      { slug: "struktura-kapitala", title: "Структура капитала", text: "1 000,25 млрд сум, 912+ акционеров", icon: "chart" },
      { slug: "emissii-cennyh-bumag", title: "Эмиссии ценных бумаг", text: "Акции, облигации, сертификаты", icon: "doc" },
      { slug: "dividendy", title: "Дивиденды и распределение прибыли", text: "Дивиденды 2022–2024", icon: "percent" },
      { slug: "vykup-akcij", title: "Выкуп акций", text: "Порядок приобретения акций", icon: "wallet" },
    ],
  },
  {
    title: "Корпоративное управление",
    cards: [
      { slug: "nabljudatelnyj-sovet", title: "Наблюдательный совет", text: "9 членов совета", icon: "users" },
      { slug: "affilirovannye-lica", title: "Аффилированные лица", text: "Доли банка в обществах", icon: "bank" },
      { slug: "korporativnye-dokumenty", title: "Корпоративные документы", text: "11 внутренних положений", icon: "doc" },
      { slug: "comply-or-explain", title: "Оценка Comply or Explain", text: "Результаты оценки с 2020 года", icon: "shield" },
    ],
  },
  {
    title: "Собрания и раскрытие информации",
    cards: [
      { slug: "obshchie-sobraniya", title: "Общие собрания акционеров", text: "Годовые и внеочередные собрания", icon: "calendar" },
      { slug: "sushchestvennye-fakty", title: "Существенные факты", text: "Реестр из 13 категорий", icon: "search" },
      { slug: "analiticheskie-obzory", title: "Аналитические обзоры", text: "Материалы о результатах банка", icon: "chart" },
      { slug: "goryachaya-liniya", title: "Горячая линия и контакты", text: "+998 78 140-00-88", icon: "phone" },
    ],
  },
];

const REPORTS = [
  { badge: "6 месяцев 2026", title: "Финансовый отчёт за 6 месяцев 2026 года", meta: "Промежуточная отчётность · RU · PDF, 4,15 MB" },
  { badge: "9 месяцев 2026", title: "Отчёт эмитента за 9 месяцев 2026", meta: "Отчёт эмитента · RU · PDF, 120,16 KB" },
  { badge: "2025 год", title: "Отчёт независимых аудиторов за 2025 год", meta: "Годовой аудит · RU · PDF, 3,16 MB" },
];

const FIN_KPI = ["Активы", "Капитал", "Чистая прибыль", "Достаточность капитала", "ROE / ROA"];

const MEETING_ROWS = [
  { date: "01.05.2026", title: "О годовом общем собрании акционеров", meta: "Годовое · прошедшее" },
  { date: "29.04.2025", title: "О годовом общем собрании акционеров", meta: "Годовое · прошедшее" },
  { date: "30.01.2025", title: "О внеочередном общем собрании", meta: "Внеочередное · прошедшее" },
];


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
  const { capitalSplit, facts } = usePageSection("investors");
  /** The newest material facts (the list is kept newest first in the CMS). */
  const factRows = facts.slice(0, 4);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Акционерам и инвесторам" }]}
        eyebrow="ЧАБ «Трастбанк» · для акционеров"
        title="Акционерам и инвесторам"
        lead="Отчётность, структура капитала, дивиденды, собрания и раскрытие информации — с указанием периода и даты публикации."
        cta={
          <>
            <Link href={invHref("finansovaya-otchetnost")} className="tb-btn tb-btn--sun">
              Финансовая отчётность
              <Icon name="arrow" className="tb-arrow" />
            </Link>
            <Link href="#razdely" className="tb-btn tb-btn--ghost">
              Все документы
            </Link>
          </>
        }
        aside={<HeroFacts items={KPI} />}
      />

      {GROUPS.map((g, gi) => (
        <PageSection
          key={g.title}
          id={gi === 0 ? "razdely" : undefined}
          alt={gi % 2 === 1}
          side={gi % 2 ? "left" : "right"}
          tight={gi > 0}
          eyebrow={gi === 0 ? "14 страниц в 6 группах" : "Разделы для инвесторов"}
          title={g.title}
          lead={gi === 0 ? "Всё, что публикует банк для акционеров" : undefined}
        >
          <CardGrid cols={g.cards.length >= 4 ? 4 : 2}>
            {g.cards.map((c, i) => (
              <TileCard key={c.slug} index={i} icon={c.icon} href={invHref(c.slug)} title={c.title} text={c.text} />
            ))}
          </CardGrid>
        </PageSection>
      ))}

      <PageSection alt side="left" eyebrow="Финансы" title="Ключевые финансовые показатели" lead="Значения появятся после согласования с финансовым департаментом — с периодом и источником">
        <div className="tf-grid tf-grid--4">
          {FIN_KPI.map((l, i) => (
            <div key={l} className="tf-card" data-rv style={vars({ "--i": i })}>
              <span className="tf-card__num">{l}</span>
              <h3>—</h3>
              <p className="tf-card__text">период · источник</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow="PDF"
        title="Последняя отчётность"
        actions={
          <Link href={invHref("finansovaya-otchetnost")} className="tb-btn tb-btn--ghost">
            Все отчёты
            <Icon name="arrow" className="tb-arrow" />
          </Link>
        }
      >
        <CardGrid>
          {REPORTS.map((r, i) => (
            <TileCard key={r.title} index={i} icon="doc" href={invHref("finansovaya-otchetnost")} title={r.title} text={r.meta} more="Посмотреть PDF">
              <span className="tf-card__meta">
                <span className="tb-badge">{r.badge}</span>
              </span>
            </TileCard>
          ))}
        </CardGrid>
      </PageSection>

      <PageSection alt side="left" eyebrow="Акции и капитал" title="Капитал и дивиденды">
        <div className="tf-grid tf-grid--2" style={{ alignItems: "stretch" }}>
          <div className="pg-panel" data-rv>
            <h3 className="pg-panel__title">Структура капитала</h3>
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
                <p className="pg-note" style={{ marginTop: 12 }}>
                  Уставный капитал 1 000,25 млрд сум · 912+ акционеров
                </p>
              </div>
            </div>
            <More href={invHref("struktura-kapitala")}>Структура капитала</More>
          </div>
          <div className="pg-panel" data-rv style={vars({ "--i": 1 })}>
            <h3 className="pg-panel__title">Дивиденды по обыкновенным акциям</h3>
            <p className="tb-lead">Начисленные и выплаченные, млн сум</p>
            <MiniBars />
            <More href={invHref("dividendy")}>Дивиденды и распределение прибыли</More>
          </div>
        </div>
      </PageSection>

      <PageSection eyebrow="Раскрытие информации" title="События и раскрытие информации">
        <div className="tf-grid tf-grid--2" style={{ alignItems: "stretch" }}>
          <div className="pg-panel" data-rv>
            <h3 className="pg-panel__title">Собрания акционеров</h3>
            <Rows rows={MEETING_ROWS.map((m) => ({ key: m.date, label: m.date, value: <>{m.title}<br /><small>{m.meta}</small></> }))} />
            <More href={invHref("obshchie-sobraniya")}>Все собрания</More>
          </div>
          <div className="pg-panel" data-rv style={vars({ "--i": 1 })}>
            <h3 className="pg-panel__title">Раскрытие информации</h3>
            <Rows rows={factRows.map((f) => ({ key: f.id, label: <span className="tb-badge">{f.code}</span>, value: f.title }))} />
            <More href={invHref("sushchestvennye-fakty")}>Реестр существенных фактов</More>
          </div>
        </div>
      </PageSection>

      <PageSection
        alt
        side="left"
        eyebrow="Горячая линия для акционеров"
        title="+998 78 140-00-88"
        lead="Пн–Пт, 09:00–18:00 · для акционеров и иностранных инвесторов. Управление ценных бумаг: +998 71 207-36-44 (внутр. 11473, 11475)."
        actions={
          <>
            <a href="tel:+998781400088" className="tb-btn tb-btn--brand">
              Позвонить
              <Icon name="phone" className="tb-arrow" />
            </a>
            <Link href={invHref("goryachaya-liniya")} className="tb-btn tb-btn--ghost">
              Задать вопрос
            </Link>
          </>
        }
      >
        {null}
      </PageSection>
    </>
  );
}

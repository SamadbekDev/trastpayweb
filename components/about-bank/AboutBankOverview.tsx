"use client";
/* eslint-disable @next/next/no-img-element -- local artwork, same as the rest of the home design (unoptimized) */

import Link from "next/link";
import { useState } from "react";
import { AB_GROUPS, AB_PAGES, abHref } from "@/data/aboutBank";
import {
  CardGrid,
  Checks,
  DocList,
  HeroFacts,
  Icon,
  PageHero,
  PageSection,
  Segmented,
  TileCard,
  vars,
} from "@/components/home/page/kit";
import { useSiteImage, useSiteImages } from "@/components/SiteImagesProvider";

/* «О банке» overview (Russian; uz / en keep components/about/AboutViews) in the main page's design. */

const STATS = [
  ["1994", "год основания"],
  ["№ 44", "лицензия ЦБ РУз от 21.10.2017"],
  ["B+ / B", "рейтинг S&P, прогноз «Стабильный»"],
  ["uz A+", "национальный рейтинг Ahbor-Reyting"],
  ["ISO 9001 · 37001", "качество и антикоррупция"],
  ["19", "офисов и центров банковских услуг"],
];

const MGMT = [
  { icon: "board", title: "Правление", text: "10 членов Правления и запись на приём", href: "/o-banke/pravlenie" },
  { icon: "committees", title: "Комитеты и комиссии", text: "4 комитета и их состав", href: "/o-banke/komitety" },
  { icon: "structure", title: "Структурные подразделения", text: "31 подразделение в 5 направлениях", href: "/o-banke/struktura" },
  { icon: "audit", title: "Внутренний аудит", text: "Состав департамента внутреннего аудита", href: "/o-banke/vnutrenniy-audit" },
  { icon: "auditor", title: "Ревизор банка", text: "Раздел в подготовке", href: "/o-banke/revizor" },
  { icon: "subsidiaries", title: "Дочерние предприятия", text: "Trast Leasing и Траст Муамалат", href: "/o-banke/dochernie" },
];

const ECO = [
  { n: 1, title: "Trastpay Mobile App", text: "Банковское обслуживание онлайн на выгодных условиях. Без отделений и очередей" },
  { n: 2, title: "Trastbank Business", text: "Банковское обслуживание онлайн на выгодных условиях. Без отделений и очередей" },
  { n: 3, title: "Foodcity Market", text: "Банковское обслуживание онлайн на выгодных условиях. Без отделений и очередей" },
  { n: 4, title: "UzEX", text: "Проведение электронных аукционов, торгов и публикация информации о тендерах и их результатах." },
];

type TabId = "bank" | "reputation" | "career" | "docs";

const TABS: { id: TabId; label: string; title: string; href: string; items: string[] }[] = [
  {
    id: "bank",
    label: "О Банке",
    title: "Наша миссия",
    href: "/o-banke/missiya",
    items: [
      "Мы работаем для наших клиентов и вместе с нашими клиентами, постоянно предлагая им новые возможности сотрудничества. Мы считаем, что партнерские отношения и взаимное доверие Клиента и Банка — залог всеобщего благополучия и процветания.",
      "Содействие приумножению капитала наших клиентов — наша профессия и источник наших доходов.",
      "Наша цель стать лучшими в качестве предоставляемых современных банковских услуг.",
    ],
  },
  {
    id: "reputation",
    label: "Репутация",
    title: "Рейтинги и награды",
    href: "/o-banke/reytingi",
    items: [
      "Standard & Poor’s подтвердило долгосрочный и краткосрочный кредитные рейтинги банка на уровне «B+/B» с прогнозом «Стабильный».",
      "Национальный рейтинг Ahbor-Reyting — «uzA+» с прогнозом «Позитивный».",
      "Награды BankExpo, «Выбор года», ITFC и других профессиональных организаций с 1998 года.",
    ],
  },
  {
    id: "career",
    label: "Карьера",
    title: "Работа в банке",
    href: "/o-banke/vakansii",
    items: [
      "Банк развивает профессиональные, деловые и личностные качества работников, предлагает новые источники мотивации и поддерживает современную корпоративную культуру.",
      "Сейчас открытых вакансий нет — заполните анкету банка и отправьте резюме, мы свяжемся, когда появится подходящая позиция.",
    ],
  },
  {
    id: "docs",
    label: "Документы",
    title: "Документы банка",
    href: "/o-banke/ustav",
    items: [
      "Устав банка и изменения к нему, лицензия Центрального банка № 44 от 21.10.2017.",
      "Правоустанавливающие документы: сведения о юридическом лице и выписка из реестра банков.",
      "Политика противодействия коррупции и политика в области качества.",
    ],
  },
];

const DOCS = ["Образец договора займа", "Информационный лист об основных условиях микрозайма", "Чек-лист до оформления договора микрозайма"];

const OFFICES = [
  { name: "ОБУ Чупон ота", address: "город Ташкент, Чиланзарский район, МСГ Катортол, улица Чопон Ота, 9-й массив, дом 26", hours: "пн–пт: 09:00–17:00; сб, вс: выходной" },
  { name: "Алмазарский универсальный ОБУ", address: "город Ташкент, Алмазарский район, улица Олтинсой, дом 27а", hours: "пн–пт: 09:00–17:00; сб: 09:00–13:00; вс: выходной" },
  { name: "ОБУ Камолот", address: "город Ташкент, Юнусабадский район, МСГ Минор, 6-й центр, дом 88", hours: "пн–пт: 09:00–17:00; сб, вс: выходной" },
  { name: "Универсальный ОБУ Чиланзар", address: "город Ташкент, Чиланзарский район, массив Чиланзар 20А, дом 4а", hours: "пн–пт: 09:00–17:00; сб, вс: выходной" },
];

function Everything() {
  const [tab, setTab] = useState<TabId>("bank");
  const cur = TABS.find((t) => t.id === tab) ?? TABS[0];
  const mission = useSiteImage("about.overviewMission");
  return (
    <PageSection
      alt
      side="left"
      eyebrow="Trastbank"
      title="Все про банк и не только"
      actions={<Segmented light items={TABS.map((t) => ({ id: t.id, label: t.label }))} active={tab} onChange={setTab} label="Все про банк" />}
    >
      <div className="tf-grid tf-grid--2" style={{ alignItems: "stretch" }}>
        <div key={tab} className="pg-panel" data-rv>
          <h3 className="pg-panel__title">{cur.title}</h3>
          <Checks items={cur.items} />
          <Link href={cur.href} className="tf-card__more" style={{ display: "inline-block" }}>
            Подробнее →
          </Link>
        </div>
        {mission ? (
          <div className="pg-panel" data-rv style={{ ...vars({ "--i": 1 }), padding: 0, overflow: "hidden", minHeight: 320 }}>
            <img src={mission} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        ) : null}
      </div>
    </PageSection>
  );
}

export default function AboutBankOverview() {
  const siteImage = useSiteImages();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "О банке" }]}
        eyebrow="ЧАБ «Трастбанк» · с 1994 года"
        title="О банке"
        lead="Частный акционерный банк «Трастбанк» создан в 1994 году как акционерный биржевой банк и является одним из ведущих банков Республики Узбекистан. Банк предоставляет весь спектр банковских продуктов и услуг частным и корпоративным клиентам."
        cta={
          <>
            <Link href="/o-banke/missiya" className="tb-btn tb-btn--sun">
              Миссия и ценности
              <Icon name="arrow" className="tb-arrow" />
            </Link>
            <Link href="/o-banke/rekvizity" className="tb-btn tb-btn--ghost">
              Реквизиты
            </Link>
          </>
        }
        aside={<HeroFacts items={STATS.map(([value, label]) => ({ value, label }))} />}
      />

      <PageSection eyebrow="О банке" title="Разделы о банке">
        <CardGrid cols={4}>
          {AB_GROUPS.map((g, i) => {
            const pages = AB_PAGES.filter((p) => p.group === g.id);
            return (
              <TileCard
                key={g.id}
                index={i}
                icon="bank"
                href={abHref(pages[0].slug)}
                title={g.title}
                text={pages.map((p) => p.title).join(" · ")}
              />
            );
          })}
        </CardGrid>
      </PageSection>

      <PageSection alt side="left" eyebrow="О банке" title="Управление">
        <CardGrid>
          {MGMT.map((m, i) => (
            <TileCard key={m.title} index={i} media={siteImage(`about.mgmt.${m.icon}`) || undefined} href={m.href} title={m.title} text={m.text} />
          ))}
        </CardGrid>
      </PageSection>

      <PageSection eyebrow="Trastbank" title="Экосистема Trastbank">
        <CardGrid cols={4}>
          {ECO.map((e, i) => (
            <TileCard key={e.n} index={i} image={siteImage(`about.eco.${e.n}`) || undefined} imageFit="contain" title={e.title} text={e.text} />
          ))}
        </CardGrid>
      </PageSection>

      <Everything />

      <PageSection eyebrow="PDF" title="Документы и образцы">
        <DocList items={DOCS.map((d) => ({ title: d, meta: "PDF · скачать" }))} />
      </PageSection>

      <PageSection
        alt
        side="left"
        eyebrow="Город Ташкент"
        title="Офисы банка и банкоматы"
        actions={
          <Link href="/filialy" className="tb-btn tb-btn--ghost">
            Все офисы на карте
            <Icon name="arrow" className="tb-arrow" />
          </Link>
        }
      >
        <CardGrid cols={2}>
          {OFFICES.map((o, i) => (
            <TileCard key={o.name} index={i} icon="pin" href="/filialy" title={o.name} text={o.address}>
              <span className="tf-card__meta">
                <span className="tb-badge" style={{ background: "var(--surface-050)", color: "var(--ink-600)" }}>
                  {o.hours}
                </span>
              </span>
            </TileCard>
          ))}
        </CardGrid>
      </PageSection>
    </>
  );
}

"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronLeft, Clock, FileDown, Filter, Search } from "lucide-react";
import StaticPageShell from "@/components/layout/StaticPageShell";
import SkeletonImage from "@/components/ui/SkeletonImage";
import { AbSidebar } from "./AboutBankLayout";
import { abFont, abInter } from "./font";
import { cx } from "./styles";

const IMG = "/images/about-bank";

/* ───────────── Hero ───────────── */

const STATS = [
  ["1994", "год основания"],
  ["№ 44", "лицензия ЦБ РУз от 21.10.2017"],
  ["B+ / B", "рейтинг S&P, прогноз «Стабильный»"],
  ["uz A+", "национальный рейтинг Ahbor-Reyting"],
  ["ISO 9001 · 37001", "качество и антикоррупция"],
  ["19", "офисов и центров банковских услуг"],
];

function Hero() {
  return (
    <section className="relative flex flex-col rounded-[24px] bg-[#193E84] p-5 text-white sm:p-8 min-[1400px]:h-[502px] min-[1400px]:p-0">
      <div className="min-[1400px]:absolute min-[1400px]:left-8 min-[1400px]:top-[34px] min-[1400px]:w-[560px]">
        <p className="text-xs font-semibold uppercase leading-4 text-white/80">
          ЧАБ «Трастбанк» · с 1994 года
        </p>
        <h1 className="mt-[12px] text-[40px] font-semibold leading-[52px] lg:text-[44px]">О банке</h1>
        <p className="mt-[14px] text-base leading-[22px] text-white/90 min-[1400px]:max-w-[560px]">
          Частный акционерный банк «Трастбанк» создан в 1994 году как акционерный биржевой банк и является одним из
          ведущих банков Республики Узбекистан. Банк предоставляет весь спектр банковских продуктов и услуг частным и
          корпоративным клиентам.
        </p>
      </div>
      <div className="mx-auto mt-6 w-full max-w-[300px] min-[1400px]:absolute min-[1400px]:right-8 min-[1400px]:top-8 min-[1400px]:mx-0 min-[1400px]:mt-0 min-[1400px]:h-[184px] min-[1400px]:w-[300px]">
        <SkeletonImage
          src={`${IMG}/overview-logo.jpg`}
          alt="Trastbank"
          width={600}
          height={368}
          unoptimized
          priority
          className="h-auto w-full rounded-[28px] min-[1400px]:h-[184px]"
        />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 min-[1400px]:absolute min-[1400px]:bottom-8 min-[1400px]:left-8 min-[1400px]:right-8 min-[1400px]:mt-0 min-[1400px]:gap-x-[13px]">
        {STATS.map(([v, l]) => (
          <div
            key={l}
            className="rounded-[20px] border border-white/30 bg-white/[0.12] px-4 py-3 min-[1400px]:h-[86px] min-[1400px]:px-[17px] min-[1400px]:pt-[15px]"
          >
            <p className="text-[22px] font-medium leading-8 min-[1400px]:text-[28px] min-[1400px]:leading-9">{v}</p>
            <p className="mt-0.5 text-xs font-medium leading-4 text-white/85 min-[1400px]:mt-1.5">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────── «Управление» ───────────── */

const MGMT = [
  { icon: "board", title: "Правление", text: "10 членов Правления и запись на приём", href: "/o-banke/pravlenie" },
  { icon: "committees", title: "Комитеты и комиссии", text: "4 комитета и их состав", href: "/o-banke/komitety" },
  { icon: "structure", title: "Структурные подразделения", text: "31 подразделение в 5 направлениях", href: "/o-banke/struktura" },
  { icon: "audit", title: "Внутренний аудит", text: "Состав департамента внутреннего аудита", href: "/o-banke/vnutrenniy-audit" },
  { icon: "auditor", title: "Ревизор банка", text: "Раздел в подготовке", href: "/o-banke/revizor" },
  { icon: "subsidiaries", title: "Дочерние предприятия", text: "Trast Leasing и Траст Муамалат", href: "/o-banke/dochernie" },
];

function Management() {
  return (
    <section className="lg:px-10">
      <h2 className="text-[32px] font-semibold leading-10 tracking-[-0.4px] text-[#110C30]">Управление</h2>
      <div className="mt-[25px] grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-6">
        {MGMT.map((m) => (
          <Link
            key={m.title}
            href={m.href}
            className="group relative block rounded-[20px] border border-[#E6E8EC] bg-[#F4F6F9] px-6 pb-6 pt-6 transition-colors hover:border-[#D9C8A0]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${IMG}/mgmt-${m.icon}.png`}
              alt=""
              width={48}
              height={48}
              className="mb-[7px] ml-[-2px] mt-[-3px] block size-12 max-w-none"
            />
            <span aria-hidden className="absolute right-[11px] top-[11px] flex size-8 items-center justify-center rounded-[8px] bg-[#EDEAE6] text-[#C9A15B]">
              <ArrowRight size={16} strokeWidth={2.2} />
            </span>
            <p className="text-sm font-semibold leading-5 text-[#110C30]">{m.title}</p>
            <p className="mt-3 text-sm leading-5 text-[#636678]">{m.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Экосистема ───────────── */

const ECO = [
  { n: 1, title: "Trastpay Mobile App", text: "Банковское обслуживание онлайн на выгодных условиях. Без отделений и очередей" },
  { n: 2, title: "Trastbank Business", text: "Банковское обслуживание онлайн на выгодных условиях. Без отделений и очередей" },
  { n: 3, title: "Foodcity Market", text: "Банковское обслуживание онлайн на выгодных условиях. Без отделений и очередей" },
  { n: 4, title: "UzEX", text: "Проведение электронных аукционов, торгов и публикация информации о тендерах и их результатах." },
];

function Ecosystem() {
  return (
    <section className={cx(abInter.className, "lg:px-10")}>
      <h2 className="text-[34px] font-bold leading-10 text-[#0F1115] lg:ml-[11px] lg:text-[40px] lg:leading-[48px]">
        Экосистема Trastbank
      </h2>
      <div className="mt-[47px] grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:items-center lg:gap-x-[30.67px]">
        {ECO.map((e) => (
          <div key={e.n} className="flex flex-col items-center text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}/eco-${e.n}.jpg`} alt="" width={141} height={141} className="size-[141px]" />
            <p className="mt-[19px] max-w-[180px] text-[24px] font-bold leading-[30px] text-[#0F1115]">{e.title}</p>
            <p className="mt-2 max-w-[250px] text-xs leading-[15px] text-[#7A7F8C]">{e.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────── «Все про банк и не только» ───────────── */

const TABS = [
  {
    id: "bank",
    label: "О Банке",
    title: "Наша миссия",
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
    items: [
      "Банк развивает профессиональные, деловые и личностные качества работников, предлагает новые источники мотивации и поддерживает современную корпоративную культуру.",
      "Сейчас открытых вакансий нет — заполните анкету банка и отправьте резюме, мы свяжемся, когда появится подходящая позиция.",
    ],
  },
  {
    id: "docs",
    label: "Документы",
    title: "Документы банка",
    items: [
      "Устав банка и изменения к нему, лицензия Центрального банка № 44 от 21.10.2017.",
      "Правоустанавливающие документы: сведения о юридическом лице и выписка из реестра банков.",
      "Политика противодействия коррупции и политика в области качества.",
    ],
  },
];

function Everything() {
  const [tab, setTab] = useState(TABS[0].id);
  const cur = TABS.find((t) => t.id === tab) ?? TABS[0];
  return (
    <section className={abInter.className}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-[34px] font-bold leading-10 text-[#0F1115] lg:text-[40px] lg:leading-[48px]">
          Все про банк и не только
        </h2>
        <div role="tablist" className="flex w-fit max-w-full flex-wrap rounded-[28px] bg-[#EBEDF2] p-[5px]">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={t.id === tab}
              onClick={() => setTab(t.id)}
              className={cx(
                "h-[45px] rounded-[23px] px-6 text-base font-medium leading-6 transition-colors",
                t.id === tab ? "bg-white text-[#0F1115] shadow-[0_1px_3px_rgba(17,12,48,0.08)]" : "text-[#7A7F8C] hover:text-[#0F1115]"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-[36px] grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_480px]">
        <div className="rounded-[28px] bg-[#F3F4F7] px-8 py-8 lg:h-[360px] lg:px-10 lg:pb-0 lg:pt-9">
          <h3 className="text-[28px] font-bold leading-9 text-[#0F1115]">{cur.title}</h3>
          <ul className="mt-5 flex flex-col gap-[14px] text-base leading-6 text-[#3F434F]">
            {cur.items.map((t) => (
              <li key={t} className="flex gap-[10px]">
                <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-[#9BA0AB]" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-[28px] lg:h-[360px]">
          <SkeletonImage
            src={`${IMG}/overview-mission.jpg`}
            alt=""
            width={960}
            height={720}
            unoptimized
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────── Документы и образцы ───────────── */

const DOCS = [
  "Образец договора займа",
  "Информационный лист об основных условиях микрозайма",
  "Чек-лист до оформления договора микрозайма",
];

function Docs() {
  return (
    <section className={cx(abInter.className, "lg:px-10")}>
      <h2 className="text-2xl font-semibold leading-8 text-[#0F1115]">Документы и образцы</h2>
      <div className="mt-[19px] grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DOCS.map((d) => (
          <a
            key={d}
            href="#"
            className="flex items-start gap-[14px] rounded-[20px] border border-[#E6E8EC] bg-white px-6 pb-[18px] pt-[19px] transition-colors hover:border-[#2D6EE3]/40"
          >
            <FileDown size={28} strokeWidth={1.7} className="mt-0.5 shrink-0 text-[#2D6EE3]" />
            <span className="flex h-full flex-col">
              <span className="block text-[15px] font-semibold leading-5 text-[#0F1115]">{d}</span>
              <span className="mt-auto block pt-[2px] text-[13px] leading-4 text-[#2D6EE3]">PDF · скачать</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Офисы банка и банкоматы ───────────── */

const OFFICES = [
  { name: "ОБУ Чупон ота", address: "город Ташкент, Чиланзарский район, МСГ Катортол, улица Чопон Ота, 9-й массив, дом 26", hours: "пн–пт: 09:00–17:00; сб, вс: выходной" },
  { name: "Алмазарский универсальный ОБУ", address: "город Ташкент, Алмазарский район, улица Олтинсой, дом 27а", hours: "пн–пт: 09:00–17:00; сб: 09:00–13:00; вс: выходной" },
  { name: "ОБУ Камолот", address: "город Ташкент, Юнусабадский район, МСГ Минор, 6-й центр, дом 88", hours: "пн–пт: 09:00–17:00; сб, вс: выходной" },
  { name: "Универсальный ОБУ Чиланзар", address: "город Ташкент, Чиланзарский район, массив Чиланзар 20А, дом 4а", hours: "пн–пт: 09:00–17:00; сб, вс: выходной" },
];

function Offices() {
  const [kind, setKind] = useState<"offices" | "atms">("offices");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(OFFICES.length - 1);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return OFFICES.map((o, i) => ({ o, i })).filter(({ o }) => !s || (o.name + " " + o.address).toLowerCase().includes(s));
  }, [q]);

  return (
    <section className={cx(abInter.className, "lg:px-10")}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[34px] font-bold leading-10 text-[#0F1115] lg:text-[40px] lg:leading-[48px]">Офисы банка и банкоматы</h2>
        <div className="flex shrink-0 items-center gap-4 text-base leading-6 text-[#0F1115]">
          <span className="hidden items-center gap-1 sm:flex">
            <ChevronLeft size={16} strokeWidth={2} />
            Город Ташкент
          </span>
          <button
            type="button"
            aria-label="Фильтры"
            className="flex size-10 items-center justify-center rounded-[12px] border border-[#E6E8EC] bg-white"
          >
            <Filter size={16} strokeWidth={2} />
          </button>
        </div>
      </div>
      <div className="mt-[62px] grid overflow-hidden rounded-[28px] border border-[#E6E8EC] bg-white shadow-[0_8px_30px_rgba(17,12,48,0.06)] lg:h-[666px] lg:grid-cols-[350px_minmax(0,1fr)]">
        <div className="flex min-h-0 flex-col px-[18px] pt-[18px]">
          <div className="grid grid-cols-2 rounded-[14px] bg-[#EEF1F7] p-[3px]">
            {(
              [
                ["offices", "Офисы"],
                ["atms", "Банкоматы"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setKind(id)}
                className={cx(
                  "h-[38px] rounded-[12px] text-sm font-semibold leading-5 transition-colors",
                  kind === id ? "border border-[#8DB1F4] bg-[#2D6EE3] text-white" : "text-[#6B7080]"
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="mt-[15px] flex h-[41px] items-center gap-2 rounded-[12px] border border-[#E6E8EC] bg-white px-[13px] text-sm text-[#9BA0AB]">
            <Search size={16} strokeWidth={2} className="shrink-0" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Поиск"
              className="min-w-0 flex-1 bg-transparent text-[#0F1115] outline-none placeholder:text-[#9BA0AB]"
            />
          </label>
          <p className="mt-6 flex items-center gap-1.5 border-b border-[#E6E8EC] pb-[9px] pl-[2px] text-xs leading-4 text-[#9BA0AB]">
            <Clock size={13} strokeWidth={2} />
            пн–пт: 09:00–17:00; сб, вс: выходной
          </p>
          <ul className="-mx-[7px] flex-1 overflow-y-auto">
            {kind === "offices" ? (
              list.map(({ o, i }) => (
                <li key={o.name} className="border-b border-[#E6E8EC] last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setSelected(i)}
                    className={cx(
                      "block w-full rounded-[14px] px-[11px] pb-[14px] pt-3 text-left transition-colors",
                      selected === i && "bg-[#F0F4FA]"
                    )}
                  >
                    <span className="block text-[17px] font-semibold leading-6 text-[#0F1115]">{o.name}</span>
                    <span className="mt-1.5 block text-xs leading-[18px] text-[#7A7F8C]">{o.address}</span>
                    <span className="mt-[7px] flex items-start gap-2 text-xs leading-4 text-[#7A7F8C]">
                      <Clock size={14} strokeWidth={2} className="mt-px shrink-0" />
                      {o.hours}
                    </span>
                  </button>
                </li>
              ))
            ) : (
              <li className="px-[11px] py-6 text-sm text-[#7A7F8C]">Список банкоматов появится позже.</li>
            )}
          </ul>
        </div>
        <div className="relative min-h-[320px] bg-[#EEEFE9] lg:min-h-0">
          <SkeletonImage
            src={`${IMG}/overview-map.jpg`}
            alt="Карта офисов и банкоматов Ташкента"
            width={1698}
            height={1348}
            unoptimized
            className="h-full w-full object-cover object-left-top"
          />
          <a
            href="https://yandex.uz/maps/10335/tashkent/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Открыть Яндекс Карты"
            className="absolute bottom-[22px] left-[20px] block h-[38px] w-[207px] rounded-[12px]"
          >
            <span className="sr-only">Открыть Яндекс Карты</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Мобильное приложение ───────────── */

function AppBanner() {
  return (
    <section
      className={cx(abInter.className, "relative overflow-hidden rounded-[28px] px-8 py-10 text-white lg:mx-10 lg:h-[400px] lg:p-0")}
      style={{
        background:
          "radial-gradient(480px 240px at 440px 50px, rgba(74,62,200,0.55), rgba(74,62,200,0) 70%), radial-gradient(420px 200px at 300px 210px, rgba(78,52,150,0.5), rgba(78,52,150,0) 70%), linear-gradient(120deg, #142558 0%, #10224F 55%, #0C1634 100%)",
      }}
    >
      <div className="lg:absolute lg:left-[32px] lg:top-[34px] lg:w-[min(700px,calc(100%-420px))]">
        <h2 className="text-[34px] font-bold leading-[42px] lg:text-[52px] lg:leading-[65px] lg:tracking-[-0.01em]">
          Мобильное приложение
          <br />
          на ваш смартфон
        </h2>
        <p className="mt-3 text-[18px] leading-7 text-white lg:mt-[11px] lg:text-[21.4px] lg:leading-[29px]">
          Переводы, открытитие счетов и вкладов, инвестии
          <br className="hidden lg:block" /> и много другое - в вашем смартфоне
        </p>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-6 lg:absolute lg:bottom-[48px] lg:left-[32px] lg:mt-0 lg:gap-10">
        <Link
          href="/servisy"
          className="inline-flex h-12 items-center rounded-[12px] bg-white px-[28.5px] text-[15px] font-semibold leading-6 text-[#0F1115] transition-colors hover:bg-white/90"
        >
          Скачать приложение
        </Link>
        <Link href="/" className="text-[15px] font-semibold leading-6 text-white hover:underline">
          Посмотреть все предложения
        </Link>
      </div>
      <div className="pointer-events-none absolute bottom-0 right-0 hidden h-[400px] w-[380px] lg:block [mask-image:linear-gradient(to_right,transparent,#000_48px)]">
        <SkeletonImage
          src={`${IMG}/overview-banner-phone.jpg`}
          alt=""
          width={760}
          height={800}
          unoptimized
          className="h-full w-full object-cover"
        />
      </div>
    </section>
  );
}

/* ───────────── Page ───────────── */

export default function AboutBankOverview() {
  return (
    <StaticPageShell>
      <div className={cx(abFont.className, "bg-white pb-16 text-[#110C30] lg:pb-[80px]")}>
        <div className="container-page pt-6 lg:pt-[37px]">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px] lg:pl-4">
            <Hero />
            <AbSidebar noTitle />
          </div>
          <div className="mt-12 lg:mt-[90px]">
            <Management />
          </div>
          <div className="mt-12 lg:mt-[89px]">
            <Ecosystem />
          </div>
          <div className="mt-16 lg:mt-[104px]">
            <Everything />
          </div>
          <div className="mt-12 lg:mt-[96px]">
            <Docs />
          </div>
          <div className="mt-12 lg:mt-[68px]">
            <Offices />
          </div>
          <div className="mt-12 lg:mt-[77px]">
            <AppBanner />
          </div>
        </div>
      </div>
    </StaticPageShell>
  );
}

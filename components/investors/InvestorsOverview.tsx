"use client";

import Link from "next/link";
import {
  Building2,
  ChartColumn,
  Clock,
  ClipboardList,
  CreditCard,
  FileCheck,
  FileText,
  FolderOpen,
  ImageIcon,
  MapPin,
  Scale,
  SearchCheck,
  ShieldCheck,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import StaticPageShell from "@/components/layout/StaticPageShell";
import SkeletonImage from "@/components/ui/SkeletonImage";
import { CAPITAL_SPLIT, DIVIDEND_BARS, FACTS } from "@/data/investorsContent";
import { invHref } from "@/data/investorsNav";
import { invFont } from "./font";
import { InvBreadcrumbs, InvSidebar } from "./InvestorsLayout";
import { cx } from "./ui";

/** «Акционерам и инвесторам» — overview page (Figma frame «00 · Обзор для инвесторов»). */

const KPI = [
  { value: "1 000,25 млрд", label: "уставный капитал, сум" },
  { value: "912+", label: "акционеров" },
  { value: "38,31 / 61,69%", label: "юрлица / физлица" },
  { value: "B+ / B", label: "рейтинг S&P, «Стабильный»" },
  { value: "9", label: "членов Наблюдательного совета" },
  { value: "Пн–Пт 9–18", label: "горячая линия для акционеров" },
];

type GroupCard = { slug: string; title: string; text: string; icon: LucideIcon };

const GROUPS: { title: string; width: string; cards: GroupCard[] }[] = [
  {
    title: "Финансовые результаты",
    width: "lg:w-[333px]",
    cards: [
      { slug: "finansovaya-otchetnost", title: "Финансовая отчётность и аудит", text: "Годовой аудит и промежуточная отчётность", icon: ClipboardList },
      { slug: "otchety-emitenta", title: "Отчёты эмитента", text: "Годовые и квартальные отчёты", icon: FolderOpen },
    ],
  },
  {
    title: "Акции и капитал",
    width: "lg:w-[308px]",
    cards: [
      { slug: "struktura-kapitala", title: "Структура капитала", text: "1 000,25 млрд сум, 912+ акционеров", icon: ChartColumn },
      { slug: "emissii-cennyh-bumag", title: "Эмиссии ценных бумаг", text: "Акции, облигации, сертификаты", icon: FileText },
      { slug: "dividendy", title: "Дивиденды и распределение прибыли", text: "Дивиденды 2022–2024", icon: TrendingUp },
      { slug: "vykup-akcij", title: "Выкуп акций", text: "Порядок приобретения акций", icon: CreditCard },
    ],
  },
  {
    title: "Корпоративное управление",
    width: "lg:w-[308px]",
    cards: [
      { slug: "nabljudatelnyj-sovet", title: "Наблюдательный совет", text: "9 членов совета", icon: Users },
      { slug: "affilirovannye-lica", title: "Аффилированные лица", text: "Доли банка в обществах", icon: Building2 },
      { slug: "korporativnye-dokumenty", title: "Корпоративные документы", text: "11 внутренних положений", icon: FileCheck },
      { slug: "comply-or-explain", title: "Оценка Comply or Explain", text: "Результаты оценки с 2020 года", icon: ShieldCheck },
    ],
  },
  {
    title: "Собрания акционеров",
    width: "lg:w-[345px]",
    cards: [{ slug: "obshchie-sobraniya", title: "Общие собрания акционеров", text: "Годовые и внеочередные собрания", icon: Scale }],
  },
  {
    title: "Раскрытие информации",
    width: "lg:w-[333px]",
    cards: [
      { slug: "sushchestvennye-fakty", title: "Существенные факты", text: "Реестр из 13 категорий", icon: SearchCheck },
      { slug: "analiticheskie-obzory", title: "Аналитические обзоры", text: "Материалы о результатах банка", icon: Clock },
    ],
  },
  {
    title: "Поддержка инвесторов",
    width: "lg:w-[345px]",
    cards: [{ slug: "goryachaya-liniya", title: "Горячая линия и контакты", text: "+998 78 140-00-88", icon: MapPin }],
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

const FACT_ROWS = [FACTS[1], FACTS[6], FACTS[7], FACTS[9]];

function H2({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={cx("text-[26px] font-semibold leading-8 text-[#110C30] lg:text-[32px] lg:leading-10", className)}>
      {children}
    </h2>
  );
}

function PanelTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-2xl font-semibold leading-8 text-[#110C30]">{children}</h3>;
}

function ArrowLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cx("text-sm font-semibold leading-5 text-[#2D6EE3] hover:underline", className)}>
      {children}
    </Link>
  );
}

function Hero() {
  return (
    <div
      className="relative overflow-hidden rounded-[24px] px-5 py-8 text-white sm:px-8 lg:h-[612px] lg:rounded-[28px] lg:px-12 lg:pb-10 lg:pt-10"
      style={{ background: "linear-gradient(160deg, #1F4FB7 0%, #2D6EE3 100%)" }}
    >
      <div className="relative z-10">
        <p className="text-xs font-normal uppercase leading-4 tracking-[0.02em] text-white/80">
          ЧАБ «Трастбанк» · для акционеров
        </p>
        <h1 className="mt-4 max-w-[560px] text-[36px] font-semibold leading-[44px] sm:text-[44px] sm:leading-[52px] lg:mt-[19px] lg:text-[56px] lg:leading-[64px]">
          Акционерам и инвесторам
        </h1>
        <p className="mt-3 max-w-[520px] text-base leading-6 text-white/90 lg:text-[18px] lg:leading-7">
          Отчётность, структура капитала, дивиденды, собрания и раскрытие информации — с указанием периода и даты
          публикации.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={invHref("finansovaya-otchetnost")}
            className="inline-flex h-12 items-center rounded-[12px] bg-white px-[22px] text-sm font-semibold text-[#2D6EE3] transition-opacity hover:opacity-90"
          >
            Финансовая отчётность
          </Link>
          <Link
            href="#razdely"
            className="inline-flex h-12 items-center rounded-[12px] bg-white/[0.18] px-[22px] text-sm font-semibold text-white transition-colors hover:bg-white/25"
          >
            Все документы
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 lg:mt-6 lg:grid-cols-3 lg:gap-x-[13px]">
          {KPI.map((k) => (
            <div key={k.label} className="rounded-[16px] border border-white/25 bg-white/[0.12] px-4 py-4 lg:h-[86px]">
              <p className="text-xl font-medium leading-8 lg:text-2xl">{k.value}</p>
              <p className="mt-1 text-xs font-semibold leading-4 text-white/75">{k.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative mx-auto mt-6 w-[260px] lg:absolute lg:right-[23px] lg:top-[44px] lg:mt-0 lg:w-[330px]">
        <SkeletonImage
          src="/images/investors/overview.png"
          alt=""
          width={843}
          height={600}
          unoptimized
          priority
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}

function GroupSection({ group }: { group: (typeof GROUPS)[number] }) {
  return (
    <div className="mt-6">
      <h3 className="text-2xl font-semibold leading-8 text-[#110C30]">{group.title}</h3>
      <div className={cx("mt-3 flex flex-wrap gap-4", group.cards.length === 4 && "lg:flex-nowrap")}>
        {group.cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.slug}
              href={invHref(c.slug)}
              className={cx(
                "group flex w-full flex-col rounded-[20px] border border-[#E6E8EC] bg-white p-6 transition-colors hover:border-[#2D6EE3]/40 sm:w-[calc(50%-8px)]",
                group.width
              )}
            >
              <span className="flex size-11 items-center justify-center rounded-[12px] bg-[#F3F6FD] text-[#2D6EE3]">
                <Icon aria-hidden size={22} strokeWidth={1.6} />
              </span>
              <span className="mt-3 flex items-start justify-between gap-3 text-sm font-semibold leading-5 text-[#110C30]">
                <span>{c.title}</span>
                <span aria-hidden className="mr-0.5 shrink-0 text-xs font-normal leading-5 text-[#2D6EE3]">→</span>
              </span>
              <span className="mt-3 text-sm leading-5 text-[#636678]">{c.text}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function SmallDonut() {
  const [a, b] = CAPITAL_SPLIT;
  return (
    <div
      className="relative size-40 shrink-0 rounded-full"
      style={{ background: `conic-gradient(${a.color} 0 ${a.pct}%, ${b.color} ${a.pct}% 100%)` }}
    >
      <div className="absolute inset-[30px] rounded-full bg-white" />
    </div>
  );
}

function MiniBars() {
  const scale = 120 / 899164;
  return (
    <div className="mt-10 flex h-[144px] items-end gap-9 px-3">
      {DIVIDEND_BARS.map((b) => (
        <div key={b.year} className="relative flex w-[72px] flex-col items-center justify-end">
          <span className="mb-2 text-xs font-semibold leading-4 text-[#110C30]">
            {b.value.toLocaleString("ru-RU")}
          </span>
          <div
            className={cx("w-full rounded-t-[6px]", b.active ? "bg-[#2D6EE3]" : "bg-[#B7CBF4]")}
            style={{ height: Math.max(Math.round(b.value * scale), 4) }}
          />
          <span className="absolute -bottom-[22px] text-xs leading-4 text-[#636678]">{b.year}</span>
        </div>
      ))}
    </div>
  );
}

export default function InvestorsOverview() {
  return (
    <StaticPageShell>
      <div className={cx(invFont.className, "bg-white text-[#110C30]")}>
        <div className="container-page">
          <div className="pt-4 lg:pt-6">
            <InvBreadcrumbs items={[{ label: "Главная", href: "/" }, { label: "Акционерам и инвесторам" }]} />
          </div>
          <div className="mt-4 grid grid-cols-1 gap-6 lg:mt-5 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-x-8 lg:items-start">
            <Hero />
            <InvSidebar />
          </div>

          <section id="razdely" className="scroll-mt-24 pt-12 lg:pt-[91px]">
            <H2>Разделы для инвесторов</H2>
            <p className="mt-1 text-base leading-6 text-[#636678]">14 страниц в 6 группах — всё, что публикует банк для акционеров</p>
            <div className="mt-5">
              {GROUPS.map((g) => (
                <GroupSection key={g.title} group={g} />
              ))}
            </div>
          </section>
        </div>

        {/* Ключевые финансовые показатели */}
        <section className="mt-12 bg-[#F3F6FD] py-12 lg:mt-12">
          <div className="container-page">
            <H2>Ключевые финансовые показатели</H2>
            <p className="mt-2 text-base leading-6 text-[#636678]">
              Значения появятся после согласования с финансовым департаментом — с периодом и источником
            </p>
            <div className="mt-[21px] grid grid-cols-2 gap-4 lg:grid-cols-5">
              {FIN_KPI.map((l) => (
                <div key={l} className="rounded-[20px] border border-[#E6E8EC] bg-white p-6 lg:h-[133px]">
                  <p className="text-xs font-semibold leading-4 text-[#636678]">{l}</p>
                  <p className="mt-[5px] text-[32px] font-semibold leading-10 text-[#110C30]">—</p>
                  <p className="mt-2 text-xs font-semibold leading-4 text-[#636678]">период · источник</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Последняя отчётность */}
        <section className="container-page pt-12 lg:pt-[48px]">
          <div className="flex items-end justify-between gap-4">
            <H2>Последняя отчётность</H2>
            <ArrowLink href={invHref("finansovaya-otchetnost")} className="shrink-0">
              Все отчёты →
            </ArrowLink>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {REPORTS.map((r) => (
              <article
                key={r.title}
                className="flex min-h-[294px] flex-col justify-between rounded-[20px] border border-[#E6E8EC] bg-white p-6"
              >
                <div>
                  <span className="inline-flex h-6 items-center rounded-full bg-[#EEF3FF] px-2.5 text-xs font-semibold text-[#2D6EE3]">
                    {r.badge}
                  </span>
                  <h3 className="mt-[9px] text-2xl font-semibold leading-8 text-[#110C30]">{r.title}</h3>
                  <p className="mt-3 text-sm leading-5 text-[#636678]">{r.meta}</p>
                </div>
                <p className="flex gap-4 text-sm leading-5">
                  <span className="font-semibold text-[#2D6EE3]">Посмотреть PDF</span>
                  <span className="font-semibold text-[#636678]">Скачать</span>
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Капитал и дивиденды */}
        <section className="mt-12 bg-[#F3F6FD] py-12">
          <div className="container-page">
            <H2>Капитал и дивиденды</H2>
            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
              <article className="flex min-h-[376px] flex-col rounded-[28px] border border-[#E6E8EC] bg-white p-8">
                <PanelTitle>Структура капитала</PanelTitle>
                <div className="mt-4 flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:gap-[28px]">
                  <SmallDonut />
                  <div className="w-full min-w-0 sm:mt-[44px] sm:flex-1">
                    <ul className="flex flex-col gap-[14px]">
                      {CAPITAL_SPLIT.map((p) => (
                        <li key={p.label} className="flex items-center justify-between gap-4 text-sm leading-4">
                          <span className="flex items-center gap-3 text-[#110C30]">
                            <span className="size-2.5 rounded-full" style={{ background: p.color }} />
                            {p.label}
                          </span>
                          <span className="font-semibold text-[#110C30]">{p.text}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-xs font-semibold leading-4 text-[#636678]">
                      Уставный капитал 1 000,25 млрд сум · 912+ акционеров
                    </p>
                  </div>
                </div>
                <ArrowLink href={invHref("struktura-kapitala")} className="mt-4">
                  Структура капитала →
                </ArrowLink>
              </article>
              <article className="flex min-h-[376px] flex-col rounded-[28px] border border-[#E6E8EC] bg-white p-8">
                <PanelTitle>Дивиденды по обыкновенным акциям</PanelTitle>
                <p className="mt-3.5 text-sm leading-5 text-[#636678]">Начисленные и выплаченные, млн сум</p>
                <MiniBars />
                <ArrowLink href={invHref("dividendy")} className="mt-[39px]">
                  Дивиденды и распределение прибыли →
                </ArrowLink>
              </article>
            </div>
          </div>
        </section>

        {/* События и раскрытие информации */}
        <section className="container-page pt-12 lg:pt-[48px]">
          <H2>События и раскрытие информации</H2>
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <article className="flex min-h-[354px] flex-col rounded-[28px] border border-[#E6E8EC] bg-white p-8">
              <PanelTitle>Собрания акционеров</PanelTitle>
              <ul className="mt-[13px] border-t border-[#E6E8EC]">
                {MEETING_ROWS.map((m, i) => (
                  <li
                    key={m.date}
                    className={cx("flex gap-6 py-[13px]", i < MEETING_ROWS.length - 1 && "border-b border-[#E6E8EC]")}
                  >
                    <span className="w-[100px] shrink-0 text-sm font-normal leading-5 text-[#2D6EE3]">{m.date}</span>
                    <span className="min-w-0">
                      <span className="block text-sm leading-5 text-[#110C30]">{m.title}</span>
                      <span className="block text-xs font-semibold leading-4 text-[#636678]">{m.meta}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <ArrowLink href={invHref("obshchie-sobraniya")} className="mt-3">
                Все собрания →
              </ArrowLink>
            </article>
            <article className="flex min-h-[354px] flex-col rounded-[28px] border border-[#E6E8EC] bg-white p-8">
              <PanelTitle>Раскрытие информации</PanelTitle>
              <ul className="mt-[13px] border-t border-[#E6E8EC]">
                {FACT_ROWS.map((f, i) => (
                  <li
                    key={f.code}
                    className={cx("flex items-center gap-4 py-[14px]", i < FACT_ROWS.length - 1 && "border-b border-[#E6E8EC]")}
                  >
                    <span className="flex h-6 w-[37px] shrink-0 items-center justify-center rounded-[8px] bg-[#EEF3FF] text-sm font-semibold leading-5 text-[#2D6EE3]">
                      {f.code}
                    </span>
                    <span className="text-sm leading-5 text-[#110C30]">{f.title}</span>
                  </li>
                ))}
              </ul>
              <ArrowLink href={invHref("sushchestvennye-fakty")} className="mt-3">
                Реестр существенных фактов →
              </ArrowLink>
            </article>
          </div>

          <div
            className="relative mt-12 overflow-hidden rounded-[24px] px-6 py-8 text-white sm:px-10 lg:h-[300px] lg:rounded-[28px] lg:px-14 lg:py-0"
            style={{ background: "linear-gradient(160deg, #120C30 0%, #1B2B7A 60%, #1F4FBE 100%)" }}
          >
            <div className="relative lg:absolute lg:left-14 lg:top-[44px] lg:w-[min(800px,calc(100%-440px))]">
              <p className="text-xs leading-4 tracking-[0.02em] text-white/70 uppercase">Горячая линия для акционеров</p>
              <p className="mt-4 text-[34px] font-semibold leading-[44px] sm:text-[44px] sm:leading-[56px] lg:text-[56px] lg:leading-[64px]">
                +998 78 140-00-88
              </p>
              <p className="mt-2 max-w-[800px] text-base leading-6 text-white/80">
                Пн–Пт, 09:00–18:00 · для акционеров и иностранных инвесторов. Управление ценных бумаг: +998 71
                207-36-44 (внутр. 11473, 11475).
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href={invHref("goryachaya-liniya")}
                  className="inline-flex h-12 items-center rounded-[12px] bg-white px-[22px] text-sm font-semibold text-[#2D6EE3]"
                >
                  Задать вопрос
                </Link>
                <Link
                  href={invHref("goryachaya-liniya")}
                  className="inline-flex h-12 items-center rounded-[12px] bg-white/[0.18] px-[22px] text-sm font-semibold text-white"
                >
                  Частые вопросы
                </Link>
              </div>
            </div>
            <div className="mt-6 flex h-[180px] flex-col items-center justify-center rounded-[20px] border border-dashed border-white/50 bg-white/10 text-center lg:absolute lg:right-14 lg:top-10 lg:mt-0 lg:h-[220px] lg:w-[320px]">
              <ImageIcon aria-hidden size={36} strokeWidth={1.5} className="text-[#3D7BEA]" />
              <p className="mt-3 text-sm font-semibold leading-5">Заглушка изображения</p>
              <p className="mt-1 text-xs leading-4">3D: телефон и гарнитура</p>
            </div>
          </div>
        </section>
        <div className="h-16 lg:h-[105px]" />
      </div>
    </StaticPageShell>
  );
}

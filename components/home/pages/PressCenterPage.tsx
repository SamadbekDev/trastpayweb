"use client";

import { useMemo, useRef, useState } from "react";
import { useLang } from "@/hooks/useLang";
import useHomePageConfig from "@/hooks/useHomePageConfig";
import { tr, trDeep } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import { PRESS_FAQ as PRESS_FAQ_RU } from "@/data/extraSections";
import type { HomePageConfig, NewsType } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import { NEWS_TYPES, newsHref, newsType } from "@/utils/news";
import { splitDate } from "../shared/text";
import StaticPage, { SectionMaterials } from "../page/StaticPage";
import { CardGrid, Chips, Faq, GridSkeleton, HeroFacts, PageHero, PageSection, Pagination, TileCard } from "../page/kit";

const PAGE_SIZE = 10;

function showingText(lang: string, shown: number, total: number) {
  if (lang === "uz") return `${total} tadan ${shown} tasi ko‘rsatilmoqda`;
  if (lang === "en") return `Showing ${shown} of ${total} results`;
  return `Показано ${shown} из ${total}`;
}

/** /press-tsentr — the CMS news (filtered by type), each opening its own page, and the FAQ. */
export default function PressCenterPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="pr">
      <PressCenter initialConfig={initialConfig} />
    </StaticPage>
  );
}

type Filter = "all" | NewsType;

/** Russian labels — translated through PAGES_DICT like the rest of the page. */
const FILTER_LABEL: Record<Filter, string> = {
  all: "Все",
  news: "Новости",
  announcement: "Объявления",
  property: "Продажа имущества",
};

function PressCenter({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const faq = trDeep(lang, PRESS_FAQ_RU, PAGES_DICT, UI_DICT);
  const { config, loading } = useHomePageConfig(initialConfig);
  const [filter, setFilterState] = useState<Filter>("all");
  const [page, setPage] = useState(1);
  const listTop = useRef<HTMLDivElement>(null);

  const all = useMemo(() => config?.news?.items ?? [], [config]);
  const items = useMemo(() => (filter === "all" ? all : all.filter((n) => newsType(n) === filter)), [all, filter]);
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageItems = items.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const setFilter = (f: Filter) => {
    setFilterState(f);
    setPage(1);
  };
  const goToPage = (p: number) => {
    setPage(p);
    listTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const count = (f: Filter) => (f === "all" ? all.length : all.filter((n) => newsType(n) === f).length);
  const filters: Filter[] = ["all", ...NEWS_TYPES.filter((f) => count(f) > 0)];

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Новости, тендеры и продажа имущества") }]}
        eyebrow={t("Пресс-центр")}
        title={t("Новости, тендеры и продажа имущества")}
        lead={t("Официальные новости ЧАБ «Трастбанк», рейтинги, конкурсы, продажа недвижимости и ответы на частые вопросы клиентов.")}
        nav={<Chips items={filters.map((f) => ({ id: f, label: t(FILTER_LABEL[f]) }))} active={filter} onChange={setFilter} label={t("Пресс-центр")} />}
        aside={<HeroFacts k={lang} items={NEWS_TYPES.filter((f) => count(f) > 0).map((f) => ({ value: String(count(f)), label: t(FILTER_LABEL[f]) }))} />}
      />

      <PageSection eyebrow={t("Пресс-центр")} title={t(FILTER_LABEL[filter])}>
        <div ref={listTop} style={{ scrollMarginTop: 120 }} />
        {loading && !all.length ? (
          <GridSkeleton />
        ) : (
          <>
          <CardGrid k={`${filter}-${current}-${lang}`}>
            {pageItems.map((item, i) => {
              const date = splitDate(item.date, lang).full;
              return (
                <TileCard
                  key={item.id}
                  index={i}
                  icon="calendar"
                  image={item.image ? getMediaUrl(item.image) : undefined}
                  href={newsHref(item)}
                  title={getLocalizedText(item.title, lang)}
                  text={getLocalizedText(item.summary, lang) || undefined}
                  textLines={3}
                  more={t("Подробнее")}
                >
                  <span className="tf-card__meta">
                    <span className="tb-badge tb-badge--brand">{getLocalizedText(item.category, lang)}</span>
                    {date && (
                      <span className="tb-badge" style={{ background: "var(--surface-050)", color: "var(--ink-600)" }}>
                        {date}
                      </span>
                    )}
                  </span>
                </TileCard>
              );
            })}
          </CardGrid>
          <Pagination
            page={current}
            total={totalPages}
            onChange={goToPage}
            label={t("Страницы новостей")}
            prevLabel={t("Назад")}
            nextLabel={t("Далее")}
            summary={showingText(lang, pageItems.length, items.length)}
          />
          </>
        )}
      </PageSection>

      <PageSection alt side="left" eyebrow="FAQ" title={t("Вопрос — Ответ (FAQ)")}>
        <Faq items={faq} />
      </PageSection>

      <SectionMaterials sectionId="press-tsentr" alt={false} />
    </>
  );
}

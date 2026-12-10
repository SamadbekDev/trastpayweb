"use client";
/* eslint-disable @next/next/no-img-element -- CMS media, same as the rest of the site (unoptimized) */

import { useLang } from "@/hooks/useLang";
import useHomePageConfig from "@/hooks/useHomePageConfig";
import { tr } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import type { HomePageConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import { newsHref, newsParagraphs } from "@/utils/news";
import { splitDate } from "../shared/text";
import StaticPage from "../page/StaticPage";
import { CardGrid, PageHero, PageSection, SmartLink, TileCard } from "../page/kit";

/** /press-tsentr/novosti/<id> — one news item of the CMS: hero, picture, full text and the latest other news. */
export default function NewsArticlePage({ id, initialConfig }: { id: string; initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="pr">
      <Article id={id} initialConfig={initialConfig} />
    </StaticPage>
  );
}

function Article({ id, initialConfig }: { id: string; initialConfig: HomePageConfig | null }) {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const L = (x: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(x, lang);
  const { config, loading, refetch } = useHomePageConfig(initialConfig);

  const items = config?.news?.items ?? [];
  const item = items.find((n) => n.id === id);
  const crumbs = [
    { label: t("Главная"), href: "/" },
    { label: t("Пресс-центр"), href: "/press-tsentr" },
  ];

  if (!item) {
    return (
      <PageHero
        k={lang}
        crumbs={crumbs}
        eyebrow={t("Пресс-центр")}
        status={loading ? "loading" : config ? "ready" : "error"}
        onRetry={refetch}
        title={config ? t("Новость не найдена") : undefined}
        cta={
          config ? (
            <SmartLink href="/press-tsentr" className="tb-btn tb-btn--sun">
              {t("Все новости")}
            </SmartLink>
          ) : undefined
        }
      />
    );
  }

  const title = L(item.title);
  const date = splitDate(item.date, lang).full;
  const body = newsParagraphs(L(item.body));
  const image = item.image ? getMediaUrl(item.image) : "";
  const others = items.filter((n) => n.id !== id).slice(0, 3);

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[...crumbs, { label: title }]}
        eyebrow={[L(item.category), date].filter(Boolean).join(" · ")}
        title={title}
        lead={L(item.summary) || undefined}
      />

      <PageSection>
        <article className="pg-stack" style={{ maxWidth: 820 }}>
          {image && (
            <img
              src={image}
              alt=""
              style={{ width: "100%", maxHeight: 460, objectFit: "cover", borderRadius: 24, marginBottom: 28 }}
            />
          )}
          {body.length ? (
            body.map((p, i) => (
              <p key={i} className="tb-lead" style={{ whiteSpace: "pre-line", marginBottom: 18 }}>
                {p}
              </p>
            ))
          ) : (
            <p className="tb-lead">{L(item.summary)}</p>
          )}
          <div style={{ marginTop: 24 }}>
            <SmartLink href="/press-tsentr" className="tb-btn tb-btn--brand">
              {t("Все новости")}
            </SmartLink>
          </div>
        </article>
      </PageSection>

      {others.length > 0 && (
        <PageSection alt side="left" eyebrow={t("Пресс-центр")} title={t("Другие новости")}>
          <CardGrid k={lang}>
            {others.map((n, i) => (
              <TileCard
                key={n.id}
                index={i}
                icon="calendar"
                image={n.image ? getMediaUrl(n.image) : undefined}
                href={newsHref(n)}
                title={L(n.title)}
                text={L(n.summary) || undefined}
                textLines={3}
                more={t("Подробнее")}
              />
            ))}
          </CardGrid>
        </PageSection>
      )}
    </>
  );
}

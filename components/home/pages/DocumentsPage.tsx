"use client";

import Link from "next/link";
import { useLang } from "@/hooks/useLang";
import useHomePageConfig from "@/hooks/useHomePageConfig";
import { tr } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import type { HomePageConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { fileHref, fileKind } from "@/utils/cmsText";
import StaticPage, { SectionMaterials } from "../page/StaticPage";
import { CardGrid, Checks, GridSkeleton, HeroFacts, Icon, PageHero, PageSection, SmartLink, TileCard } from "../page/kit";

/** /dokumenty — banking legislation, internal documents and open data; lists and files from the CMS («Документы»). */
export default function DocumentsPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="dk">
      <Documents initialConfig={initialConfig} />
    </StaticPage>
  );
}

/** A document of the list: a link (file opens in a new tab) when the CMS has a file / link, plain text otherwise. */
function DocLink({ title, href }: { title: string; href?: string }) {
  const url = fileHref(href);
  if (!url) return <>{title}</>;
  const kind = fileKind(href);
  return (
    <SmartLink href={url} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>
      {title}
      {kind ? <span className="tb-badge" style={{ marginLeft: 8, verticalAlign: "middle" }}>{kind}</span> : null}
    </SmartLink>
  );
}

function Documents({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const L = (x: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(x, lang);
  const { config, loading } = useHomePageConfig(initialConfig);
  const categories = config?.documents?.categories ?? [];
  const openData = config?.documents?.openData ?? [];

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Нормативные документы и открытые данные") }]}
        eyebrow={t("Банковское законодательство и открытые данные")}
        title={t("Нормативные документы и открытые данные")}
        lead={t("Правовая база банковской деятельности в Республике Узбекистан, внутренние документы банка и наборы открытых данных.")}
        aside={
          <HeroFacts
            k={lang}
            items={categories
              .map((c) => ({ value: String(c.items?.length ?? 0), label: L(c.title) }))
              .concat(openData.length ? [{ value: String(openData.length), label: t("Открытые данные (Ochiq ma’lumotlar)") }] : [])}
          />
        }
      />

      <PageSection eyebrow={t("Банковское законодательство и открытые данные")} title={t("Нормативные документы и открытые данные")}>
        {loading && !categories.length ? (
          <GridSkeleton count={3} />
        ) : (
          <CardGrid k={lang}>
            {categories.map((cat, i) => (
              <TileCard key={cat.id} index={i} title={L(cat.title)} auto>
                <div style={{ marginTop: 18 }}>
                  <Checks items={(cat.items ?? []).map((d) => <DocLink key={d.id} title={L(d.title)} href={d.href} />)} />
                </div>
              </TileCard>
            ))}
          </CardGrid>
        )}
      </PageSection>

      {openData.length > 0 && (
        <PageSection
          alt
          side="left"
          eyebrow="Ochiq ma’lumotlar"
          title={t("Открытые данные (Ochiq ma’lumotlar)")}
          actions={
            <Link href="/aktsioneram" className="tb-btn tb-btn--ghost">
              {t("Отчётность акционерам →").replace(/\s*→\s*$/, "")}
              <Icon name="arrow" className="tb-arrow" />
            </Link>
          }
        >
          <CardGrid k={`od-${lang}`}>
            {openData.map((ds, i) => {
              const url = fileHref(ds.href);
              return (
                <TileCard key={ds.id} index={i} icon="chart" title={L(ds.title)} href={url || undefined} more={url ? t("Открыть") : undefined} auto>
                  {ds.formats ? (
                    <span className="tf-card__meta">
                      <span className="tb-badge tb-badge--brand">{ds.formats}</span>
                    </span>
                  ) : null}
                </TileCard>
              );
            })}
          </CardGrid>
        </PageSection>
      )}

      <SectionMaterials sectionId="dokumenty" alt={false} />
    </>
  );
}

/**
 * Section inner page in the main page's design (components/home): the deep hero with crumbs and the section name,
 * then the migrated content in a white panel, prev / next and the section menu on the right.
 * Server component: the page is prerendered in ru / uz / en (texts of the old site in each language) and <ByLang>
 * shows the one matching the UI language.
 */
import type { ReactNode } from "react";
import ByLang from "@/components/i18n/ByLang";
import { ContentBlocks } from "@/components/content/ContentBlocks";
import { LegacyFeed } from "@/components/content/LegacyFeed";
import { extractFeed, withoutDeadPagers } from "@/data/legacy/feed";
import PageShell from "@/components/home/PageShell";
import { PageHero, PageRoot, PageSection, Pager, SideLayout, SideMenu, type Crumb } from "@/components/home/page/kit";
import { LEGACY_PAGES, getLegacyPageIn, legacyAncestors, legacyTitleIn } from "@/data/legacy/content";
import { LEGACY_INDEX, inSection, legacyLabel, sectionKeys, sectionTitle, sectionTree, type LegacySection } from "@/data/legacy/sections";
import { tr } from "@/i18n/tr";
import { UI_DICT } from "@/i18n/dict/ui";
import type { HomePageConfig, Language } from "@/types/pageConfig";

/** The section's menu (overview + its pages, groups fold open). */
export function SectionSideNav({ section, activeHref, lang = "ru" }: { section: LegacySection; activeHref: string; lang?: Language }) {
  return (
    <SideMenu
      title={sectionTitle(section, lang)}
      titleHref={section.base}
      items={[
        { label: tr(lang, "Обзор раздела", UI_DICT), href: section.base },
        ...sectionTree(section, lang).map((n) => ({ label: n.label, href: n.href, children: n.children.length ? n.children : undefined })),
      ]}
      activeHref={activeHref}
    />
  );
}

/** Notice shown when a page has no Uzbek / English version on the old site. */
export function RussianOnlyNote({ lang }: { lang: Language }) {
  return <p className="pg-note">{tr(lang, "Материал опубликован только на русском языке.", UI_DICT)}</p>;
}

function SectionPage({
  section,
  pageKey,
  lang,
  before,
  after,
}: {
  section: LegacySection;
  pageKey: string;
  lang: Language;
  before?: ReactNode;
  after?: ReactNode;
}) {
  const { page, fallback } = getLegacyPageIn(pageKey, lang)!;
  const keys = sectionKeys(section);
  const ancestors = legacyAncestors(pageKey).filter((k) => inSection(section, k, LEGACY_PAGES[k]));
  const label = (k: string) => (LEGACY_INDEX[k] ? legacyLabel(k, lang) : legacyTitleIn(k, lang));
  // Detail pages are not in the menu: highlight their nearest menu ancestor, link back to the parent.
  const menuKey = page.detail ? [...ancestors].reverse().find((k) => keys.includes(k)) : pageKey;
  const parentKey = ancestors.at(-1);
  const idx = page.detail ? -1 : keys.indexOf(pageKey);
  const prevKey = idx > 0 ? keys[idx - 1] : undefined;
  const nextKey = idx >= 0 && idx < keys.length - 1 ? keys[idx + 1] : undefined;
  const ui = (s: string) => tr(lang, s, UI_DICT);
  // news-style lists (dated linked headings) get a working date filter and pages instead of the scraped dead ones
  const feed = page.detail ? null : extractFeed(pageKey, page.blocks, fallback ? "ru" : lang);

  const crumbs: Crumb[] = [
    { label: ui("Главная"), href: "/" },
    { label: sectionTitle(section, lang), href: section.base },
    ...ancestors.map((k) => ({ label: label(k), href: LEGACY_PAGES[k].path! })),
    { label: page.detail ? page.title : legacyLabel(pageKey, lang) },
  ];

  const prev =
    page.detail && parentKey
      ? { label: label(parentKey), href: LEGACY_PAGES[parentKey].path! }
      : prevKey
        ? { label: legacyLabel(prevKey, lang), href: LEGACY_INDEX[prevKey].path! }
        : undefined;
  const next = nextKey ? { label: legacyLabel(nextKey, lang), href: LEGACY_INDEX[nextKey].path! } : undefined;

  return (
    <>
      <PageHero crumbs={crumbs} eyebrow={sectionTitle(section, lang)} title={page.title} />
      <PageSection tight>
        <SideLayout side={<SectionSideNav section={section} lang={lang} activeHref={(menuKey && LEGACY_INDEX[menuKey]?.path) ?? ""} />}>
          {fallback ? <RussianOnlyNote lang={lang} /> : null}
          {before}
          {feed ? (
            <>
              {feed.rest.length ? (
                <div className="pg-panel" data-rv>
                  <ContentBlocks blocks={feed.rest} lang={lang} />
                </div>
              ) : null}
              <LegacyFeed items={feed.items} lang={lang} />
            </>
          ) : (
            <div className="pg-panel" data-rv>
              <ContentBlocks blocks={withoutDeadPagers(page.blocks)} lang={lang} />
            </div>
          )}
          {after}
          <Pager
            prev={prev}
            next={next}
            prevCaption={page.detail ? ui("Назад к разделу") : ui("Предыдущий раздел")}
            nextCaption={ui("Следующий раздел")}
          />
        </SideLayout>
      </PageSection>
    </>
  );
}

export function LegacySectionView({
  section,
  pageKey,
  initialConfig = null,
  before,
  after,
}: {
  section: LegacySection;
  pageKey: string;
  /** the CMS config of «/» loaded on the server (header / footer) */
  initialConfig?: HomePageConfig | null;
  /** Extra content rendered above / below the migrated blocks (e.g. forms). */
  before?: ReactNode;
  after?: ReactNode;
}) {
  const render = (lang: Language) => <SectionPage section={section} pageKey={pageKey} lang={lang} before={before} after={after} />;
  return (
    <PageShell initialConfig={initialConfig} fallback>
      <PageRoot prefix="lg">
        <ByLang ru={render("ru")} uz={render("uz")} en={render("en")} />
      </PageRoot>
    </PageShell>
  );
}

"use client";

import Link from "next/link";
import { useLang } from "@/hooks/useLang";
import { tr, trDeep } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import { SITEMAP_GROUPS as SITEMAP_GROUPS_RU } from "@/data/extraSections";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage from "../page/StaticPage";
import { Icon, PageHero, PageSection, QuickLinks, vars } from "../page/kit";

/** /karta-sajta — the site map. */
export default function SitemapPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="sm">
      <Sitemap />
    </StaticPage>
  );
}

function Sitemap() {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const groups = trDeep(lang, SITEMAP_GROUPS_RU, PAGES_DICT, UI_DICT);

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Карта сайта ЧАБ «Трастбанк»") }]}
        eyebrow={t("Навигация")}
        title={t("Карта сайта ЧАБ «Трастбанк»")}
        lead={t("Полная структура разделов для частных клиентов, бизнеса, акционеров, финансовых институтов и справочной информации.")}
        aside={<QuickLinks k={lang} items={groups.map((g, i) => ({ id: g.title, label: g.title, href: `#sm-${i}` }))} />}
      />

      <PageSection>
        <div key={lang} className="tf-grid tf-grid--2">
          {groups.map((g, gi) => (
            <div key={g.title} id={`sm-${gi}`} className="pg-panel" data-rv style={vars({ "--i": gi % 2, scrollMarginTop: 96 })}>
              <h2 className="pg-panel__title">{g.title}</h2>
              <ul className="pg-docs">
                {g.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="pg-doc" style={{ gridTemplateColumns: "minmax(0, 1fr) 40px", padding: "12px 12px 12px 18px" }}>
                      <b>{l.label}</b>
                      <span className="pg-doc__go">
                        <Icon name="arrowUR" size={18} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PageSection>
    </>
  );
}

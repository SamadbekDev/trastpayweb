"use client";

import Link from "next/link";
import { useLang } from "@/hooks/useLang";
import { tr, trDeep } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import { INVESTORS_SECTIONS as INVESTORS_SECTIONS_RU } from "@/data/institutionalPages";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage, { SectionMaterials } from "../page/StaticPage";
import { CardGrid, Checks, Icon, PageHero, PageSection, QuickLinks, TileCard } from "../page/kit";

/** /aktsioneram/materialy — the archive overview of the shareholders' section (materials migrated from trustbank.uz). */
export default function InvestorsMaterialsPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="im">
      <Materials />
    </StaticPage>
  );
}

function Materials() {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const sections = trDeep(lang, INVESTORS_SECTIONS_RU, PAGES_DICT, UI_DICT);

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Акционерам и инвесторам"), href: "/aktsioneram" }, { label: t("Архив материалов") }]}
        eyebrow={t("Корпоративное управление и раскрытие информации")}
        title={t("Архив материалов")}
        lead={t(
          "Ключевые сведения о корпоративном управлении, структуре акционерного капитала, финансовой отчётности и собраниях акционеров ЧАБ «Трастбанк» (тикер на РФБ «Тошкент»: TRSB)."
        )}
        aside={<QuickLinks k={lang} items={sections.map((s) => ({ id: s.id, label: s.title, href: `#${s.id}` }))} />}
      />

      <PageSection eyebrow={t("Акционерам и инвесторам")} title={t("Архив материалов")}>
        <CardGrid cols={2} k={lang}>
          {sections.map((s, i) => (
            <div key={s.id} id={s.id} style={{ scrollMarginTop: 96 }}>
              <TileCard index={i} icon="chart" title={s.title} text={s.description}>
                <span className="tf-card__meta">
                  <span className="tb-badge tb-badge--brand">{s.badge}</span>
                </span>
                <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--line-200)" }}>
                  <Checks items={s.items} />
                </div>
              </TileCard>
            </div>
          ))}
        </CardGrid>
        <div className="pg-panel" data-rv style={{ marginTop: 18, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
          <div>
            <h3 className="pg-panel__title" style={{ marginBottom: 6 }}>
              {t("Нужны официальные документы или реквизиты?")}
            </h3>
            <p className="tf-card__text" style={{ margin: 0 }}>
              {t("Свяжитесь с корпоративным секретариатом или перейдите в раздел «О банке».")}
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href="/o-banke" className="tb-btn tb-btn--ghost">
              {t("О банке")}
            </Link>
            <Link href="/kontakty" className="tb-btn tb-btn--brand">
              {t("Контакты и реквизиты")}
              <Icon name="arrow" className="tb-arrow" />
            </Link>
          </div>
        </div>
      </PageSection>

      <SectionMaterials sectionId="aktsioneram" />
    </>
  );
}

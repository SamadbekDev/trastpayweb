"use client";

import { useLang } from "@/hooks/useLang";
import { tr, trDeep } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import { DIGITAL_SERVICES as DIGITAL_SERVICES_RU } from "@/data/servicesAndApplications";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage, { SectionMaterials } from "../page/StaticPage";
import { CardGrid, Checks, PageHero, PageSection, QuickLinks, TileCard } from "../page/kit";

/** /servisy — remote banking and services of the bank. */
export default function ServicesPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="sv">
      <Services />
    </StaticPage>
  );
}

function Services() {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const services = trDeep(lang, DIGITAL_SERVICES_RU, PAGES_DICT, UI_DICT);

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Сервисы ЧАБ «Трастбанк»") }]}
        eyebrow={t("Дистанционное обслуживание и сервисы")}
        title={t("Сервисы ЧАБ «Трастбанк»")}
        lead={t(
          "Управляйте счетами, открывайте вклады, оплачивайте коммунальные услуги и арендуйте депозитарные ячейки — онлайн и в офисах банка."
        )}
        aside={<QuickLinks k={lang} items={services.map((s) => ({ id: s.id, label: s.title, href: `#${s.anchor}` }))} />}
      />

      <PageSection eyebrow={t("Дистанционное обслуживание и сервисы")} title={t("Сервисы ЧАБ «Трастбанк»")}>
        <CardGrid cols={2} k={lang}>
          {services.map((s, i) => (
            <div key={s.id} id={s.anchor} style={{ scrollMarginTop: 96 }}>
              <TileCard index={i} icon="bolt" title={s.title} text={s.subtitle} href={s.ctaHref} more={s.ctaLabel}>
                <span className="tf-card__meta">
                  <span className="tb-badge tb-badge--brand">{s.badge}</span>
                </span>
                <div style={{ marginTop: 18 }}>
                  <Checks items={s.features} />
                </div>
              </TileCard>
            </div>
          ))}
        </CardGrid>
      </PageSection>

      <SectionMaterials sectionId="servisy" />
    </>
  );
}

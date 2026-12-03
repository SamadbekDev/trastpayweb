"use client";

import { useState } from "react";
import Link from "next/link";
import BusinessLoanCalculator from "@/components/corporate/BusinessLoanCalculator";
import { pickText, useLang } from "@/hooks/useLang";
import { tr } from "@/i18n/tr";
import { CORPORATE_DICT } from "@/i18n/dict/corporate";
import { usePageSection } from "@/components/content/PageSectionData";
import type { CorporateCategoryId } from "@/types/pages";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage, { SectionMaterials } from "../page/StaticPage";
import { CardGrid, Checks, Chips, Icon, PageHero, PageSection, QuickLinks, TileCard } from "../page/kit";

/**
 * /biznes — corporate clients: products by category, cards, the business app, loan calculator and RKO tariffs.
 * Products, cards, the app's features and the tariff plans come from the CMS section «business».
 */
export default function BusinessPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="bz">
      <Business />
    </StaticPage>
  );
}

function Business() {
  const lang = useLang();
  const t = (s: string) => tr(lang, s, CORPORATE_DICT);
  const { categories, products, cards, tariffPlans: plans, onlineFeatures } = usePageSection("business");
  const features = onlineFeatures.map((f) => f.text);
  const [category, setCategory] = useState<CorporateCategoryId | "all">("all");
  const shown = category === "all" ? products : products.filter((p) => p.category === category);

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: pickText(lang, "Главная", "Bosh sahifa", "Home"), href: "/" }, { label: t("Корпоративным клиентам") }]}
        eyebrow={t("Корпоративным клиентам · ООО · ИП · МСБ")}
        title={t("Расширьте свой бизнес с Трастбанком")}
        lead={t(
          "Кредиты до 10 млрд сумов (в т.ч. наличными до 3–5 млрд сум), РКО, лизинг, гарантии, ВЭД, корпоративные карты и приложение Trust Bank Business — всё для развития вашей компании."
        )}
        cta={
          <>
            <Link href="/zayavki?tab=business" className="tb-btn tb-btn--sun">
              {t("Станьте нашим клиентом")}
              <Icon name="arrow" className="tb-arrow" />
            </Link>
            <Link href="/tarify" className="tb-btn tb-btn--ghost">
              {t("Тарифы РКО")}
            </Link>
          </>
        }
        aside={
          <QuickLinks
            k={lang}
            title={t("Быстрые действия")}
            items={[
              { label: t("Кредиты и финансирование для бизнеса"), href: "/biznes/kredity" },
              { label: t("Открыть расчётный счёт и РКО"), href: "/biznes/rko" },
              { label: t("Финансовый лизинг и гарантии"), href: "/biznes/lizing" },
              { label: t("Подключить зарплатный проект"), href: "/biznes/zarplatnyj-proekt" },
            ]}
          />
        }
      />

      <PageSection
        id="financing"
        eyebrow={t("Корпоративным клиентам")}
        title={t("Продукты и услуги для бизнеса")}
        lead={t("Актуальные программы кредитования, расчётно-кассового обслуживания, ВЭД и инвестиций с официального сайта trustbank.uz")}
      >
        <div style={{ marginBottom: 28 }} data-rv>
          <Chips light items={[{ id: "all" as const, label: t("Все") }, ...categories]} active={category} onChange={setCategory} label={t("Продукты и услуги для бизнеса")} />
        </div>
        <CardGrid k={`${category}-${lang}`}>
          {shown.map((p, i) => (
            <TileCard key={p.id} index={i} icon="briefcase" href={p.href} title={p.title} text={p.description} more={t("Подробнее")}>
              <span className="tf-card__meta">
                <span className="tb-badge tb-badge--brand">{p.badge}</span>
                {p.rateLabel && <span className="tb-badge tb-badge--brand">{p.rateLabel}</span>}
                {p.termLabel && (
                  <span className="tb-badge" style={{ background: "var(--surface-050)", color: "var(--ink-600)" }}>
                    {p.termLabel}
                  </span>
                )}
              </span>
            </TileCard>
          ))}
        </CardGrid>
      </PageSection>

      <PageSection alt side="left" eyebrow={t("Корпоративным клиентам")} title={t("Корпоративные пластиковые карты")} lead={t("Удобные расчёты для компании и сотрудников в Узбекистане и за рубежом")}>
        <CardGrid k={`cards-${lang}`}>
          {cards.map((c, i) => (
            <TileCard key={c.id} index={i} icon="card" title={c.title} text={c.subtitle}>
              <span className="tf-card__meta">
                <span className="tb-badge tb-badge--brand">{c.badge}</span>
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: "auto", paddingTop: 22 }}>
                <Link href={c.orderHref} className="tb-btn tb-btn--brand" style={{ height: 44, padding: "0 20px", fontSize: 14 }}>
                  {t("Заказать")}
                </Link>
                <Link href={c.detailHref} className="tb-btn tb-btn--ghost" style={{ height: 44, padding: "0 20px", fontSize: 14 }}>
                  {t("Описание")}
                </Link>
              </div>
            </TileCard>
          ))}
        </CardGrid>
      </PageSection>

      <PageSection
        eyebrow={t("Мобильный банк для бизнеса")}
        title="Trust Bank Business"
        lead={t("Мобильное приложение для юридических лиц и частных предпринимателей, являющихся клиентами ЧАБ «Трастбанк».")}
        actions={
          <Link href="/servisy" className="tb-btn tb-btn--ghost">
            {t("Подробнее о ДБО")}
            <Icon name="arrow" className="tb-arrow" />
          </Link>
        }
      >
        <div className="pg-panel" data-rv>
          <div className="tf-grid tf-grid--2" style={{ gap: "14px 32px" }}>
            <Checks items={features.slice(0, Math.ceil(features.length / 2))} />
            <Checks items={features.slice(Math.ceil(features.length / 2))} />
          </div>
        </div>
      </PageSection>

      <PageSection alt side="left">
        <div className="pg-embed" data-rv>
          <BusinessLoanCalculator />
        </div>
      </PageSection>

      <PageSection
        eyebrow={t("Корпоративным клиентам")}
        title={t("Тарифные планы РКО")}
        lead={t("Линейка тарифов для классического и цифрового обслуживания бизнеса")}
        actions={
          <Link href="/tarify" className="tb-btn tb-btn--ghost">
            {t("Все тарифы и PDF")}
            <Icon name="arrow" className="tb-arrow" />
          </Link>
        }
      >
        <CardGrid cols={4} k={`plans-${lang}`}>
          {plans.map((p, i) => (
            <TileCard key={p.id} index={i} href={p.href} title={p.name} text={p.description} more={t("Открыть тариф")}>
              <span className="tf-card__meta">
                <span className="tb-badge tb-badge--brand">{p.badge}</span>
              </span>
              <div style={{ marginTop: 16 }}>
                <Checks items={p.highlights.map((h) => h.text)} />
              </div>
            </TileCard>
          ))}
        </CardGrid>
      </PageSection>

      <SectionMaterials sectionId="biznes" />
    </>
  );
}

"use client";

import Link from "next/link";
import { usePageSection } from "@/components/content/PageSectionData";
import { pickText, useLang } from "@/hooks/useLang";
import { tr } from "@/i18n/tr";
import { CORPORATE_DICT } from "@/i18n/dict/corporate";
import { Checks, Faq, Icon, PageHero, PageSection, vars } from "@/components/home/page/kit";

/**
 * A business product (/biznes/<product>) in the main page's design: the deep hero with the key figure on the right,
 * the main conditions as tiles, benefits + documents and the FAQ. Rendered inside a PageRoot (see app/biznes/[...slug]).
 * The product page comes from the CMS section «business» (`details`, found by slug).
 */
export default function ProductDetailTemplate({
  slug,
  backHref = "/biznes",
  backLabel = "Корпоративным клиентам",
}: {
  slug: string;
  backHref?: string;
  backLabel?: string;
}) {
  const lang = useLang();
  const t = (s: string) => tr(lang, s, CORPORATE_DICT);
  const data = usePageSection("business").details.find((d) => d.slug === slug);
  if (!data) return null;

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[
          { label: pickText(lang, "Главная", "Bosh sahifa", "Home"), href: "/" },
          { label: t(backLabel), href: backHref },
          { label: data.title },
        ]}
        eyebrow={data.category}
        title={data.title}
        lead={data.subtitle}
        cta={
          <>
            <Link href="/zayavki?tab=business" className="tb-btn tb-btn--sun">
              {t("Оставить заявку")}
              <Icon name="arrow" className="tb-arrow" />
            </Link>
            <Link href="/tarify" className="tb-btn tb-btn--ghost">
              {t("Все тарифы")}
            </Link>
          </>
        }
        aside={
          <aside className="tf-links">
            <h2>{data.heroMetricLabel}</h2>
            <dl className="pg-facts">
              <div style={{ gridColumn: "1 / -1" }}>
                <dt className="tb-num">{data.heroMetricValue}</dt>
                <dd>{data.heroMetricSub}</dd>
              </div>
              {data.heroFacts.map((f) => (
                <div key={f.id}>
                  <dt className="tb-num" style={{ fontSize: 20 }}>
                    {f.value}
                  </dt>
                  <dd>{f.label}</dd>
                </div>
              ))}
            </dl>
          </aside>
        }
      />

      <PageSection eyebrow={data.category} title={t("Основные условия")}>
        <div className="tf-grid tf-grid--4">
          {data.conditions.map((c, i) => (
            <div key={c.id} className="tf-card tf-card--auto" data-rv style={vars({ "--i": i % 4 })}>
              <span className="tf-card__text" style={{ marginTop: 0 }}>
                {c.label}
              </span>
              <h3 style={{ marginTop: 10 }}>{c.value}</h3>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection alt side="left">
        <div className="tf-grid tf-grid--2">
          <div className="pg-panel" data-rv>
            <h3 className="pg-panel__title">{t("Преимущества для бизнеса")}</h3>
            <Checks items={data.benefits.map((b) => b.text)} />
          </div>
          <div className="pg-panel" data-rv style={vars({ "--i": 1 })}>
            <h3 className="pg-panel__title">{t("Необходимые документы")}</h3>
            <Checks items={data.documents.map((d) => d.text)} />
          </div>
        </div>
      </PageSection>

      {data.faq.length > 0 && (
        <PageSection eyebrow="FAQ" title={t("Частые вопросы")}>
          <Faq items={data.faq} />
        </PageSection>
      )}
    </>
  );
}

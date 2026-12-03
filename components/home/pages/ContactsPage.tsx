"use client";

import Link from "next/link";
import OfficesDirectory from "@/components/content/OfficesDirectory";
import { useLang } from "@/hooks/useLang";
import { tr } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import useHomePageConfig from "@/hooks/useHomePageConfig";
import type { HomePageConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import StaticPage, { SectionMaterials } from "../page/StaticPage";
import { HeroFacts, Icon, PageHero, PageSection, Rows, vars } from "../page/kit";

/**
 * /kontakty — head office contacts, bank requisites (CMS «Контакты и реквизиты» → footer.requisites)
 * and the offices directory (CMS «Офисы и банкоматы»).
 */
export default function ContactsPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="ct">
      <Contacts initialConfig={initialConfig} />
    </StaticPage>
  );
}

const tel = (s: string) => `tel:${s.replace(/[^\d+]/g, "")}`;

function Contacts({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  // same config as the page frame (PageShell); the server copy when there is one
  const { config } = useHomePageConfig(initialConfig);
  const r = config?.footer?.requisites;
  const dash = (x?: string) => x?.trim() || "—";
  const req = {
    address: dash(getLocalizedText(r?.address, lang)),
    callCenter: dash(r?.callCenter),
    helpline: dash(r?.helpline),
    email: r?.email?.trim() || "",
    workHours: getLocalizedText(r?.workHours, lang),
    mfo: dash(r?.mfo),
    inn: dash(r?.inn),
    oked: dash(r?.oked),
    swift: dash(r?.swift),
  };

  const contacts = [
    { icon: "pin", label: t("Адрес головного офиса"), value: req.address },
    {
      icon: "phone",
      label: t("Колл-центр / Телефон доверия"),
      value: (
        <>
          <a href={tel(req.callCenter.split(/[,;]/)[0])} className="inline-flex min-h-11 items-center lg:min-h-0">{req.callCenter}</a>
          <br />
          <small style={{ fontWeight: 400, color: "var(--ink-600)" }}>
            {t("Телефон доверия")}: {req.helpline}
          </small>
        </>
      ),
    },
    {
      icon: "mail",
      label: t("Электронная почта и режим работы"),
      value: (
        <>
          {req.email ? <a href={`mailto:${req.email}`} className="-my-3 inline-block break-all py-3 lg:my-0 lg:py-0">{req.email}</a> : "—"}
          <br />
          <small style={{ fontWeight: 400, color: "var(--ink-600)" }}>{req.workHours}</small>
        </>
      ),
    },
  ];

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Контакты и реквизиты") }]}
        eyebrow={t("Связь с банком")}
        title={t("Контакты и реквизиты")}
        lead={t("Головной офис ЧАБ «Трастбанк», единый колл-центр, телефон доверия и банковские реквизиты.")}
        cta={
          <>
            <Link href="/filialy" className="tb-btn tb-btn--sun">
              {t("Карта филиалов и банкоматов")}
              <Icon name="arrow" className="tb-arrow" />
            </Link>
            <Link href="/zayavki?tab=appeal" className="tb-btn tb-btn--ghost">
              {t("Отправить обращение")}
            </Link>
          </>
        }
        aside={
          <HeroFacts
            k={lang}
            items={[
              { value: req.callCenter, label: t("Колл-центр / Телефон доверия") },
              { value: req.swift, label: t("SWIFT код") },
              { value: req.mfo, label: t("МФО (код банка)") },
              { value: req.inn, label: t("ИНН") },
            ]}
          />
        }
      />

      <PageSection eyebrow={t("Связь с банком")} title={t("Контактная информация")}>
        <div className="tf-grid tf-grid--2">
          <div className="pg-panel" data-rv>
            <h2 className="pg-panel__title">{t("Контактная информация")}</h2>
            <div className="pg-checks" style={{ gap: 22 }}>
              {contacts.map((c) => (
                <div key={c.label} style={{ display: "grid", gridTemplateColumns: "44px minmax(0, 1fr)", gap: 16 }}>
                  <span className="pg-doc__icon">
                    <Icon name={c.icon} size={20} />
                  </span>
                  <div>
                    <div style={{ fontSize: 13, color: "var(--ink-600)" }}>{c.label}</div>
                    <div className="pg-prose" style={{ fontWeight: 600, fontSize: 16 }}>
                      {c.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="pg-panel" data-rv style={vars({ "--i": 1 })}>
            <h2 className="pg-panel__title">{t("Реквизиты банка")}</h2>
            <Rows
              rows={[
                { label: t("Полное наименование"), value: t("Частный акционерный банк «Трастбанк»") },
                { label: t("МФО (код банка)"), value: req.mfo },
                { label: t("ИНН"), value: req.inn },
                { label: t("ОКЕД"), value: req.oked },
                { label: t("SWIFT код"), value: req.swift },
                { label: t("Лицензия"), value: t("№ 44 от 21.10.2017 г.") },
              ]}
            />
          </div>
        </div>
      </PageSection>

      <PageSection
        alt
        side="left"
        eyebrow={t("Связь с банком")}
        title={tr(lang, "Офисы банковских услуг", UI_DICT)}
        lead={tr(lang, "Адреса, телефоны и ИНН всех офисов и центров банковских услуг.", UI_DICT)}
      >
        <OfficesDirectory />
      </PageSection>

      <SectionMaterials sectionId="kontakty" alt={false} />
    </>
  );
}

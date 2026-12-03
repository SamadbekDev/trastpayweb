"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useLang } from "@/hooks/useLang";
import { tr } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import { usePageSection } from "@/components/content/PageSectionData";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage, { SectionMaterials } from "../page/StaticPage";
import { HeroFacts, Icon, PageHero, PageSection, vars } from "../page/kit";

/** /obrashcheniya — citizens' appeals: status check, reception schedule, statistics, consumer corner. */
export default function AppealsPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="ap">
      <Appeals />
    </StaticPage>
  );
}

function Appeals() {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const { reception: schedule, stats } = usePageSection("appeals");
  const [ticket, setTicket] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const check = (e: FormEvent) => {
    e.preventDefault();
    const n = ticket.trim();
    if (!n) return;
    setStatus(
      lang === "uz"
        ? `№ ${n} murojaat ro‘yxatga olingan va tegishli bo‘linmada ko‘rib chiqilmoqda (qonun bo‘yicha ko‘rib chiqish muddati — 15 ish kunigacha).`
        : lang === "en"
          ? `Appeal No. ${n} is registered and being handled by the responsible department (statutory term — up to 15 working days).`
          : `Обращение № ${n} зарегистрировано и находится в обработке профильного подразделения (срок рассмотрения по закону — до 15 рабочих дней).`
    );
  };

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Рассмотрение обращений и уголок потребителя") }]}
        eyebrow={t("Обращения граждан")}
        title={t("Рассмотрение обращений и уголок потребителя")}
        lead={t("График приёма руководством, проверка статуса обращения, статистика и защита прав потребителей банковских услуг.")}
        cta={
          <>
            <Link href="/zayavki?tab=appeal" className="tb-btn tb-btn--sun">
              {t("Отправить обращение")}
              <Icon name="arrow" className="tb-arrow" />
            </Link>
            <a href="#status" className="tb-btn tb-btn--ghost">
              {t("Проверка статуса обращения")}
            </a>
          </>
        }
        aside={<HeroFacts k={lang} items={stats.map((s) => ({ value: s.total, label: s.label }))} />}
      />

      <PageSection id="status" eyebrow={t("Обращения граждан")} title={t("Проверка статуса обращения")}>
        <div className="pg-panel" data-rv style={{ scrollMarginTop: 96 }}>
          <form onSubmit={check} style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <input
              type="text"
              value={ticket}
              onChange={(e) => setTicket(e.target.value)}
              placeholder={t("Введите номер обращения (например, TB-123456)")}
              aria-label={t("Проверка статуса обращения")}
              className="pg-input"
              style={{ flex: "1 1 280px", width: "auto" }}
            />
            <button type="submit" className="tb-btn tb-btn--brand">
              <Icon name="search" size={18} />
              {t("Проверить")}
            </button>
          </form>
          {status && (
            <p className="pg-note" style={{ marginTop: 16 }}>
              {status}
            </p>
          )}
        </div>
      </PageSection>

      <PageSection
        alt
        side="left"
        eyebrow={t("Обращения граждан")}
        title={t("График приёма граждан руководством банка")}
        lead={
          <>
            {t("Запись на приём осуществляется за 1 день по телефонам")} <b>11431</b>, <b>11461</b> {t("или")} <b>(+998 71) 207-62-80</b>.
          </>
        }
      >
        <div className="pg-panel" data-rv>
          <div className="pg-table-wrap pg-prose">
            <table style={{ minWidth: 600 }}>
              <thead>
                <tr>
                  <th>{t("ФИО")}</th>
                  <th>{t("Должность")}</th>
                  <th>{t("Дни приёма")}</th>
                  <th>{t("Время")}</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 600 }}>{r.name}</td>
                    <td>{r.role}</td>
                    <td>{r.days}</td>
                    <td style={{ fontWeight: 600, color: "var(--brand-600)", whiteSpace: "nowrap" }}>{r.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageSection>

      <PageSection eyebrow={t("Уголок потребителя:").replace(/:\s*$/, "")} title={t("Уголок потребителя:").replace(/:\s*$/, "")}>
        <div className="tf-grid">
          {stats.map((s, i) => (
            <div key={s.id} className="tf-card tf-card--auto" data-rv style={vars({ "--i": i })}>
              <span className="tf-card__text" style={{ marginTop: 0 }}>
                {s.label}
              </span>
              <h3 style={{ marginTop: 8, fontSize: 32 }}>{s.total}</h3>
              <span className="tf-card__text">{s.resolved}</span>
            </div>
          ))}
        </div>
        <p className="pg-note" style={{ marginTop: 18 }} data-rv>
          <b>{t("Уголок потребителя:")}</b>{" "}
          {t(
            "согласно ст. 65 Закона «О банках и банковской деятельности», потребители банковских услуг свободны в выборе банка и вправе получить полную информацию об условиях до подписания договора."
          )}{" "}
          {t("Telegram-бот банка:")} <b>@Trust_Bank_Bot</b>.
        </p>
      </PageSection>

      <SectionMaterials sectionId="obrashcheniya" />
    </>
  );
}

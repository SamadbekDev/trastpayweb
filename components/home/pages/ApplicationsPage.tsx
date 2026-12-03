"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { pickText, useLang } from "@/hooks/useLang";
import { tr, trDeep } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import {
  CARD_TYPES_LIST as CARD_TYPES_LIST_RU,
  CREDIT_TYPES_LIST as CREDIT_TYPES_LIST_RU,
  TRUSTBANK_BRANCHES_LIST as TRUSTBANK_BRANCHES_LIST_RU,
} from "@/data/servicesAndApplications";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage from "../page/StaticPage";
import { Chips, Icon, PageHero, PageSection, QuickLinks } from "../page/kit";
import { APPLICATION_TABS, type ApplicationTab } from "./applicationTabs";

/** /zayavki — online applications (card, credit, business, citizens' appeal); `?tab=` picks the form. */
export default function ApplicationsPage({ initialConfig, initialTab }: { initialConfig: HomePageConfig | null; initialTab: ApplicationTab }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="za">
      <Applications initialTab={initialTab} />
    </StaticPage>
  );
}

function Field({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <label className={`pg-label${wide ? " is-wide" : ""}`}>
      {label}
      {children}
    </label>
  );
}

function Applications({ initialTab }: { initialTab: ApplicationTab }) {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const branches = trDeep(lang, TRUSTBANK_BRANCHES_LIST_RU, PAGES_DICT, UI_DICT);
  const credits = trDeep(lang, CREDIT_TYPES_LIST_RU, PAGES_DICT, UI_DICT);
  const cards = trDeep(lang, CARD_TYPES_LIST_RU, PAGES_DICT, UI_DICT);
  const [tab, setTab] = useState<ApplicationTab>(initialTab);
  const [ref, setRef] = useState<string | null>(null);

  const pick = (id: ApplicationTab) => {
    setTab(id);
    setRef(null);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRef(`TB-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const current = APPLICATION_TABS.find((x) => x.id === tab)!;

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Оформить заявку онлайн") }]}
        eyebrow={t("Онлайн-заявки")}
        title={t("Оформить заявку онлайн")}
        lead={t("Заполните форму — специалист ЧАБ «Трастбанк» свяжется с вами для подтверждения и оформления продукта.")}
        nav={<Chips items={APPLICATION_TABS.map((x) => ({ id: x.id, label: t(x.label) }))} active={tab} onChange={pick} label={t("Онлайн-заявки")} />}
        aside={
          <QuickLinks
            k={lang}
            title={pickText(lang, "Полезно знать", "Foydali", "Good to know")}
            items={[
              { label: pickText(lang, "Кредиты для частных лиц", "Jismoniy shaxslar uchun kreditlar", "Personal loans"), href: "/kredity" },
              { label: pickText(lang, "Банковские карты", "Bank kartalari", "Bank cards"), href: "/karty" },
              { label: pickText(lang, "Корпоративным клиентам", "Korporativ mijozlar", "Business clients"), href: "/biznes" },
              { label: pickText(lang, "Обращения граждан", "Fuqarolar murojaatlari", "Citizens’ appeals"), href: "/obrashcheniya" },
            ]}
          />
        }
      />

      <PageSection id="form" eyebrow={t("Онлайн-заявки")} title={t(current.label)}>
        <div className="pg-panel" data-rv key={tab}>
          {ref ? (
            <div className="pg-stack" style={{ justifyItems: "start" }}>
              <span className="pg-doc__icon">
                <Icon name="check" size={22} />
              </span>
              <h3 className="pg-panel__title" style={{ margin: 0 }}>
                {t("Заявка принята!")}
              </h3>
              <p className="tf-card__text" style={{ margin: 0, maxWidth: 560 }}>
                {t("Регистрационный номер вашей заявки:")} <b>{ref}</b>
                {t(". Наш сотрудник свяжется с вами в рабочее время (Пн–Пт 09:00–18:00) или вы можете уточнить статус по номеру")} <b>1287</b>.
              </p>
              <button type="button" onClick={() => setRef(null)} className="tb-btn tb-btn--brand">
                {t("Отправить ещё одну заявку")}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="pg-form">
              {tab === "card" && (
                <>
                  <Field label={t("Тип заявки *")}>
                    <select required className="pg-input">
                      <option value="new">{t("Выпуск новой карты")}</option>
                      <option value="reissue">{t("Перевыпуск карты")}</option>
                    </select>
                  </Field>
                  <Field label={t("Тип карты *")}>
                    <select required className="pg-input">
                      {cards.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </Field>
                </>
              )}

              {tab === "credit" && (
                <Field label={t("Кредитный продукт *")} wide>
                  <select required className="pg-input">
                    {credits.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </Field>
              )}

              {tab === "business" && (
                <>
                  <Field label={t("Наименование организации / ИП *")}>
                    <input required className="pg-input" placeholder={t("ООО «Пример»")} />
                  </Field>
                  <Field label={t("Услуга для бизнеса *")}>
                    <select required className="pg-input">
                      <option>{t("Открытие расчётного счёта (РКО)")}</option>
                      <option>{t("Кредит для бизнеса")}</option>
                      <option>{t("Финансовый лизинг")}</option>
                      <option>{t("Банковская гарантия / Факторинг")}</option>
                      <option>{t("Зарплатный проект / Торговый терминал")}</option>
                    </select>
                  </Field>
                </>
              )}

              <Field label={t("ФИО *")}>
                <input required className="pg-input" placeholder={t("Иванов Иван Иванович")} />
              </Field>
              <Field label={t("Мобильный телефон *")}>
                <input required type="tel" className="pg-input" placeholder="+998 90 123-45-67" />
              </Field>

              {tab !== "appeal" && (
                <Field label={t("Филиал / ОБУ банка *")}>
                  <select required className="pg-input">
                    {branches.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </Field>
              )}

              <Field label={pickText(lang, "E-mail", "Elektron pochta", "E-mail")}>
                <input type="email" className="pg-input" placeholder="name@example.uz" />
              </Field>

              {tab !== "appeal" && (
                <>
                  <Field label={t("Серия и номер паспорта / ID-карты")}>
                    <input className="pg-input" placeholder="AD 1234567" />
                  </Field>
                  <Field label={t("Дата рождения")}>
                    <input type="date" className="pg-input" />
                  </Field>
                </>
              )}

              {tab === "appeal" && (
                <Field label={t("Текст обращения *")} wide>
                  <textarea required rows={4} className="pg-input" placeholder={t("Опишите ваш вопрос или обращение...")} />
                </Field>
              )}

              <div className="is-wide">
                <button type="submit" className="tb-btn tb-btn--brand tb-btn--lg">
                  {t("Отправить заявку")}
                  <Icon name="arrow" className="tb-arrow" />
                </button>
              </div>
            </form>
          )}
        </div>
      </PageSection>
    </>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { useLang } from "@/hooks/useLang";
import useHomePageConfig from "@/hooks/useHomePageConfig";
import { tr } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import type { HomePageConfig } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { fileHref, textLines } from "@/utils/cmsText";
import StaticPage from "../page/StaticPage";
import { CardGrid, Checks, Icon, PageHero, PageSection, TileCard, vars } from "../page/kit";

const MAX_CV_BYTES = 5 * 1024 * 1024;

/** A human message for a failed send (the API's validation texts are Russian, translated via the dictionary). */
async function submitError(res: Response, t: (x: string) => string): Promise<string> {
  if (res.status === 429) return t("Слишком много отправок. Попробуйте позже.");
  if (res.status === 413) return t("Файл резюме больше 5 МБ");
  if (res.status === 400) {
    const data = (await res.json().catch(() => ({}))) as { message?: string | string[] };
    const msg = Array.isArray(data.message) ? data.message[0] : data.message;
    if (msg) return t(msg);
  }
  return t("Не удалось отправить резюме. Попробуйте ещё раз позже.");
}

/** /vakansii — open vacancies, selection criteria and the CV form; all texts from the CMS («Вакансии»). */
export default function VacanciesPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="vc">
      <Vacancies initialConfig={initialConfig} />
    </StaticPage>
  );
}

function Vacancies({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const L = (x: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(x, lang);
  const { config } = useHomePageConfig(initialConfig);
  const data = config?.vacancies;
  const criteria = (data?.criteria ?? []).map(L).filter(Boolean);
  const open = (data?.items ?? []).filter((v) => v.active !== false);
  const formFile = fileHref(data?.formFile);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [vacancyId, setVacancyId] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const body = new FormData(form);
    const file = body.get("file");
    if (file instanceof File) {
      if (!file.size) body.delete("file");
      else if (file.size > MAX_CV_BYTES) {
        setError(t("Файл резюме больше 5 МБ"));
        return;
      } else if (!/\.(pdf|docx)$/i.test(file.name)) {
        setError(t("Прикрепите резюме в формате PDF или DOCX"));
        return;
      }
    }
    if (!body.get("vacancyId")) body.delete("vacancyId");

    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/applications", { method: "POST", body });
      if (res.ok) {
        form.reset();
        setVacancyId("");
        setSent(true);
        return;
      }
      setError(await submitError(res, t));
    } catch {
      setError(t("Не удалось отправить резюме. Проверьте подключение и попробуйте ещё раз."));
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Вакансии в ЧАБ «Трастбанк»") }]}
        eyebrow={t("Карьера и кадровая политика")}
        title={t("Вакансии в ЧАБ «Трастбанк»")}
        lead={L(data?.intro) || undefined}
        cta={
          <>
            <a href="#cv" className="tb-btn tb-btn--sun">
              {t("Отправить резюме")}
              <Icon name="arrow" className="tb-arrow" />
            </a>
            {formFile && (
              <a href={formFile} target="_blank" rel="noopener noreferrer" className="tb-btn tb-btn--ghost">
                <Icon name="download" size={18} />
                {L(data?.formFileLabel) || t("Скачать анкету банка")}
              </a>
            )}
          </>
        }
      />

      {open.length > 0 && (
        <PageSection eyebrow={t("Карьера и кадровая политика")} title={t("Открытые вакансии")}>
          <CardGrid cols={open.length === 1 ? 2 : 3} k={lang}>
            {open.map((v, i) => {
              const meta = [L(v.department), L(v.location), L(v.employment)].filter(Boolean);
              const requirements = textLines(L(v.requirements));
              return (
                <TileCard key={v.id} index={i} icon="briefcase" title={L(v.title)} text={L(v.description) || undefined} auto>
                  {meta.length > 0 && (
                    <span className="tf-card__meta">
                      {meta.map((m) => (
                        <span key={m} className="tb-badge tb-badge--brand">
                          {m}
                        </span>
                      ))}
                    </span>
                  )}
                  {requirements.length > 0 && (
                    <div style={{ marginTop: 16 }}>
                      <Checks items={requirements} />
                    </div>
                  )}
                  <a
                    href="#cv"
                    onClick={() => {
                      setVacancyId(v.id);
                      setSent(false);
                    }}
                    className="tb-btn tb-btn--brand"
                    style={{ marginTop: 18, width: "fit-content" }}
                  >
                    {t("Откликнуться")}
                    <Icon name="arrow" className="tb-arrow" />
                  </a>
                </TileCard>
              );
            })}
          </CardGrid>
        </PageSection>
      )}

      <PageSection id="cv" alt={open.length > 0} eyebrow={t("Карьера и кадровая политика")} title={t("Основные критерии отбора")}>
        <div className="tf-grid tf-grid--2">
          <div className="pg-stack">
            {criteria.length > 0 && (
              <div className="pg-panel" data-rv>
                <Checks items={criteria} />
              </div>
            )}
            <div className="pg-panel" data-rv style={vars({ "--i": 1 })}>
              {open.length === 0 && <h3 className="pg-panel__title">{t("В настоящее время открытых вакансий нет")}</h3>}
              <p className="tf-card__text" style={{ marginTop: 0 }}>
                {t("Заполните анкету банка и прикрепите её к резюме — мы свяжемся с вами, когда появится подходящая позиция.")}
              </p>
              <p className="pg-note" style={{ marginTop: 18 }}>
                {t("По вопросам трудоустройства и стажировок вы также можете обращаться в Департамент по работе с персоналом через колл-центр")}{" "}
                <b>1287</b>.
              </p>
            </div>
          </div>

          <div className="pg-panel" data-rv style={vars({ "--i": 2 })}>
            <h3 className="pg-panel__title">{t("Отправить резюме")}</h3>
            {sent ? (
              <div className="pg-stack">
                <p className="pg-note">
                  <b>{t("Резюме отправлено!")}</b> {t("Спасибо за интерес к работе в ЧАБ «Трастбанк». HR-специалисты рассмотрят вашу анкету и свяжутся с вами при наличии подходящей вакансии.")}
                </p>
                <button type="button" onClick={() => setSent(false)} className="tb-btn tb-btn--ghost" style={{ width: "fit-content" }}>
                  {t("Отправить ещё одно резюме")}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="pg-form">
                {open.length > 0 && (
                  <label className="pg-label is-wide">
                    {t("Вакансия")}
                    <select name="vacancyId" className="pg-input" value={vacancyId} onChange={(e) => setVacancyId(e.target.value)}>
                      <option value="">{t("Без конкретной вакансии")}</option>
                      {open.map((v) => (
                        <option key={v.id} value={v.id}>
                          {L(v.title)}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                <label className="pg-label is-wide">
                  {t("ФИО *")}
                  <input name="name" required maxLength={120} autoComplete="name" className="pg-input" placeholder={t("Каримов Азиз Анварович")} />
                </label>
                <label className="pg-label">
                  {t("Телефон *")}
                  <input
                    name="phone"
                    required
                    type="tel"
                    autoComplete="tel"
                    pattern="\+?[\d\s\(\)\-]{7,20}"
                    className="pg-input"
                    placeholder="+998 90 123-45-67"
                  />
                </label>
                <label className="pg-label">
                  E-mail *
                  <input name="email" required type="email" maxLength={160} autoComplete="email" className="pg-input" placeholder="name@example.uz" />
                </label>
                <label className="pg-label is-wide">
                  {t("Желаемая позиция и опыт *")}
                  <textarea
                    name="message"
                    required
                    rows={3}
                    maxLength={3000}
                    className="pg-input"
                    placeholder={t("Кратко опишите ваш опыт и желаемую должность...")}
                  />
                </label>
                <label className="pg-label is-wide">
                  {t("Файл резюме (PDF или DOCX, до 5 МБ)")}
                  <input
                    name="file"
                    type="file"
                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    className="pg-input"
                  />
                </label>
                {/* Honeypot: invisible to people, bots fill it in. */}
                <input
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }}
                />
                {error && (
                  <p className="pg-note is-wide" role="alert" style={{ color: "#C62828" }}>
                    {error}
                  </p>
                )}
                <button type="submit" disabled={sending} className="tb-btn tb-btn--brand is-wide">
                  {sending ? t("Отправляем…") : t("Отправить анкету")}
                </button>
              </form>
            )}
          </div>
        </div>
      </PageSection>
    </>
  );
}

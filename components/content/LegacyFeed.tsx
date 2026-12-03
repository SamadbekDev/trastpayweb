"use client";
/* eslint-disable @next/next/no-img-element -- migrated old-site photos with unknown sizes */

import { useEffect, useMemo, useRef, useState } from "react";
import { SmartLink } from "@/components/home/page/kit";
import { Icon } from "@/components/home/shared/icons";
import type { FeedItem } from "@/data/legacy/feed";
import type { Language } from "@/types/pageConfig";

const PAGE_SIZE = 6;

const TEXT = {
  period: { ru: "Период", uz: "Muddat", en: "Period" },
  from: { ru: "с", uz: "dan", en: "From" },
  to: { ru: "по", uz: "gacha", en: "To" },
  reset: { ru: "Сбросить", uz: "Tozalash", en: "Reset" },
  found: { ru: "Найдено", uz: "Topildi", en: "Found" },
  empty: { ru: "За выбранный период материалов нет.", uz: "Tanlangan muddatda materiallar yo‘q.", en: "Nothing was published in this period." },
  prev: { ru: "Предыдущая страница", uz: "Oldingi sahifa", en: "Previous page" },
  next: { ru: "Следующая страница", uz: "Keyingi sahifa", en: "Next page" },
  pages: { ru: "Страницы", uz: "Sahifalar", en: "Pages" },
  more: { ru: "Подробнее", uz: "Batafsil", en: "Read more" },
  pick: { ru: "Выберите дату", uz: "Sanani tanlang", en: "Pick a date" },
  clear: { ru: "Очистить дату", uz: "Sanani tozalash", en: "Clear date" },
  prevMonth: { ru: "Предыдущий месяц", uz: "Oldingi oy", en: "Previous month" },
  nextMonth: { ru: "Следующий месяц", uz: "Keyingi oy", en: "Next month" },
} as const;

const MONTHS: Record<Language, string[]> = {
  ru: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
  uz: ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};
const WEEKDAYS: Record<Language, string[]> = {
  ru: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
  uz: ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"],
  en: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
};

const pad = (n: number) => String(n).padStart(2, "0");
const isoOf = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
/** "2026-11-19" → "19.11.2026" */
const showDate = (iso: string) => iso.split("-").reverse().join(".");

/**
 * Date field in the site's design: "dan 19.11.2026" pill that opens a month calendar.
 * Days with publications are marked; days outside [min, max] are disabled.
 */
function DateField({
  label,
  value,
  onChange,
  min,
  max,
  marked,
  lang,
}: {
  label: string;
  value: string;
  onChange: (iso: string) => void;
  min: string;
  max: string;
  marked: Set<string>;
  lang: Language;
}) {
  const t = (k: keyof typeof TEXT) => TEXT[k][lang];
  const [open, setOpen] = useState(false);
  const start = value || max || new Date().toISOString().slice(0, 10);
  const [view, setView] = useState(() => ({ y: +start.slice(0, 4), m: +start.slice(5, 7) - 1 }));
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const toggle = () => {
    if (!open) setView({ y: +start.slice(0, 4), m: +start.slice(5, 7) - 1 });
    setOpen(!open);
  };
  const shift = (d: number) => setView(({ y, m }) => ({ y: y + Math.floor((m + d) / 12), m: (((m + d) % 12) + 12) % 12 }));

  const days = new Date(view.y, view.m + 1, 0).getDate();
  const lead = (new Date(view.y, view.m, 1).getDay() + 6) % 7; // Monday first
  const first = isoOf(view.y, view.m, 1);
  const last = isoOf(view.y, view.m, days);

  return (
    <div className={`pg-date${open ? " is-open" : ""}${value ? " has-value" : ""}`} ref={box}>
      <button type="button" className="pg-date__btn" onClick={toggle} aria-expanded={open} aria-haspopup="dialog">
        <span className="pg-date__label">{label}</span>
        <span className="pg-date__value">{value ? showDate(value) : t("pick")}</span>
        <Icon name="calendar" size={17} />
      </button>
      {value ? (
        <button type="button" className="pg-date__clear" onClick={() => onChange("")} aria-label={t("clear")}>
          ×
        </button>
      ) : null}

      {open ? (
        <div className="pg-cal" role="dialog" aria-label={label}>
          <div className="pg-cal__head">
            <button type="button" onClick={() => shift(-1)} disabled={!!min && first <= min} aria-label={t("prevMonth")}>
              <Icon name="arrowL" size={16} />
            </button>
            <b>
              {MONTHS[lang][view.m]} {view.y}
            </b>
            <button type="button" onClick={() => shift(1)} disabled={!!max && last >= max} aria-label={t("nextMonth")}>
              <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="pg-cal__grid">
            {WEEKDAYS[lang].map((w) => (
              <span key={w} className="pg-cal__wd">
                {w}
              </span>
            ))}
            {Array.from({ length: lead }, (_, i) => (
              <span key={`e${i}`} />
            ))}
            {Array.from({ length: days }, (_, i) => {
              const iso = isoOf(view.y, view.m, i + 1);
              const off = (!!min && iso < min) || (!!max && iso > max);
              const cls = [iso === value && "is-active", marked.has(iso) && "is-marked"].filter(Boolean).join(" ");
              return (
                <button
                  key={iso}
                  type="button"
                  className={cls || undefined}
                  disabled={off}
                  aria-pressed={iso === value}
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** 1 … 4 5 6 … 12: always the first / last page and two around the current one. */
function pageList(page: number, total: number): (number | "gap")[] {
  const out: (number | "gap")[] = [];
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || Math.abs(p - page) <= 1) out.push(p);
    else if (out[out.length - 1] !== "gap") out.push("gap");
  }
  return out;
}

/** News list of a migrated section page: date range filter, cards and page switcher. */
export function LegacyFeed({ items, lang }: { items: FeedItem[]; lang: Language }) {
  const t = (k: keyof typeof TEXT) => TEXT[k][lang];
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);

  const bounds = useMemo(() => {
    const dates = items.map((i) => i.iso).filter(Boolean).sort();
    return { min: dates[0] ?? "", max: dates[dates.length - 1] ?? "", marked: new Set(dates) };
  }, [items]);

  const filtered = useMemo(() => {
    if (!from && !to) return items;
    // the range works whichever way round the dates were picked
    const [lo, hi] = from && to && from > to ? [to, from] : [from, to];
    return items.filter((i) => i.iso && (!lo || i.iso >= lo) && (!hi || i.iso <= hi));
  }, [items, from, to]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const shown = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const active = Boolean(from || to);

  const go = (p: number) => {
    setPage(p);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const onFrom = (v: string) => (setFrom(v), setPage(1));
  const onTo = (v: string) => (setTo(v), setPage(1));

  return (
    <div className="pg-feed" ref={top}>
      <form className="pg-feed__filter" onSubmit={(e) => e.preventDefault()} role="search">
        <span className="pg-feed__label">
          <Icon name="calendar" size={18} /> {t("period")}
        </span>
        <div className="pg-feed__range">
          <DateField label={t("from")} value={from} onChange={onFrom} min={bounds.min} max={to || bounds.max} marked={bounds.marked} lang={lang} />
          <span className="pg-feed__dash" aria-hidden>
            —
          </span>
          <DateField label={t("to")} value={to} onChange={onTo} min={from || bounds.min} max={bounds.max} marked={bounds.marked} lang={lang} />
        </div>
        <button type="button" className="pg-feed__reset" onClick={() => (setFrom(""), setTo(""), setPage(1))} disabled={!active}>
          {t("reset")}
        </button>
        <span className="pg-feed__count" aria-live="polite">
          {t("found")}: {filtered.length}
        </span>
      </form>

      {shown.length ? (
        <ul className="pg-feed__grid">
          {shown.map((it) => (
            <li key={it.href + it.title}>
              <SmartLink href={it.href} className="pg-feed__card">
                <span className="pg-feed__media">
                  {it.image ? <img src={it.image} alt="" loading="lazy" /> : <Icon name="doc" size={34} />}
                </span>
                <span className="pg-feed__body">
                  {it.date ? (
                    <time className="pg-feed__date" dateTime={it.iso || undefined}>
                      {it.date}
                    </time>
                  ) : null}
                  <b className="pg-feed__title">{it.title}</b>
                  {it.summary ? <span className="pg-feed__summary">{it.summary}</span> : null}
                  <span className="pg-feed__more">
                    {t("more")} <Icon name="arrow" size={16} />
                  </span>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      ) : (
        <p className="pg-note">{t("empty")}</p>
      )}

      {pages > 1 ? (
        <nav className="pg-pages" aria-label={t("pages")}>
          <button type="button" className="pg-pages__arrow" onClick={() => go(current - 1)} disabled={current === 1} aria-label={t("prev")}>
            <Icon name="arrowL" size={18} />
          </button>
          {pageList(current, pages).map((p, i) =>
            p === "gap" ? (
              <span key={`gap-${i}`} className="pg-pages__gap">
                …
              </span>
            ) : (
              <button
                key={p}
                type="button"
                className={p === current ? "is-active" : undefined}
                aria-current={p === current ? "page" : undefined}
                onClick={() => go(p)}
              >
                {p}
              </button>
            )
          )}
          <button type="button" className="pg-pages__arrow" onClick={() => go(current + 1)} disabled={current === pages} aria-label={t("next")}>
            <Icon name="arrow" size={18} />
          </button>
        </nav>
      ) : null}
    </div>
  );
}

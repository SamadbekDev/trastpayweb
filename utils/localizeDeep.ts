import type { Language } from "@/types/pageConfig";

type Localized<T> = T extends { ru: string; uz?: string; en?: string }
  ? string
  : T extends (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

const isText = (v: unknown): v is { ru: string; uz?: string; en?: string } =>
  Boolean(v) &&
  typeof v === "object" &&
  !Array.isArray(v) &&
  "ru" in (v as object) &&
  Object.keys(v as object).every((k) => k === "ru" || k === "uz" || k === "en");

/**
 * CMS page data in one language: every { ru, uz, en } becomes the text of `lang` (Russian when that
 * translation is empty); everything else is kept as is.
 */
export function localizeDeep<T>(value: T, lang: Language): Localized<T> {
  const walk = (v: unknown): unknown => {
    if (isText(v)) return (v[lang] ?? "").trim() || v.ru || "";
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(value) as Localized<T>;
}

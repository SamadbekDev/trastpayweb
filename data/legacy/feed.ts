/**
 * News-style list pages of the old site (/press-tsentr/news, /press-tsentr/about-us, …) were scraped as flat blocks:
 * a dead "За период с: / по: / X" filter, then [photo] + date + linked heading + teaser per item and a dead
 * "[Начало](#) [1](#) [2](…)" pager. This turns them into feed items for <LegacyFeed> (working date filter + pages).
 * SERVER ONLY (reads the migrated pages).
 */
import type { ContentBlock } from "@/types/content";
import type { Language } from "@/types/pageConfig";
import { LEGACY_PAGES, legacyDetailKeys } from "./content";

export interface FeedItem {
  title: string;
  href: string;
  /** date as printed on the old site ("19 ноя 2026") */
  date: string;
  /** yyyy-mm-dd, "" when the date could not be read */
  iso: string;
  image?: string;
  summary?: string;
}

/* month prefixes in ru / uz / en; checked in order, so "мар" wins over "ма(й|я)" */
const MONTHS: string[][] = [
  ["янв", "yan", "jan"],
  ["фев", "fev", "feb"],
  ["мар", "mar"],
  ["апр", "apr"],
  ["ма", "may"],
  ["июн", "iyun", "iyn", "jun"],
  ["июл", "iyul", "iyl", "jul"],
  ["авг", "avg", "aug"],
  ["сен", "sen", "sep"],
  ["окт", "okt", "oct"],
  ["ноя", "noy", "nov"],
  ["дек", "dek", "dec"],
];
const DATE_RE = /^\s*(\d{1,2})\s+([A-Za-zА-Яа-яЁё‘'ʻ]+)\.?\s+(\d{4})\s*$/;
const pad = (n: number) => String(n).padStart(2, "0");

/** "19 ноя 2026" / "19 Noy 2026" / "19 Nov 2026" → "2026-11-19"; "" when it is not a date. */
export function parseLegacyDate(s: string): string {
  const m = DATE_RE.exec(s);
  if (!m) return "";
  const word = m[2].toLowerCase();
  const month = MONTHS.findIndex((ps) => ps.some((p) => word.startsWith(p)));
  return month < 0 ? "" : `${m[3]}-${pad(month + 1)}-${pad(+m[1])}`;
}

const isFilterText = (b: ContentBlock) =>
  b.type === "text" && b.paragraphs.some((p) => /^(За период с:|Muddat: dan:|For the period from:|Update date)/i.test(p.trim()));

/** The old site's page switcher: "[Начало](#)", "[1](#)", "[2](…)", …, "[Конец](…)". */
export const isDeadPager = (b: ContentBlock) =>
  b.type === "list" && b.items.length > 1 && b.items.every((s) => /^\[[^\]]{1,12}\]\([^)]*\)$/.test(s.trim())) && b.items.some((s) => /^\[\d+\]/.test(s.trim()));

/** Blocks without the old site's dead pager lists (they link nowhere on the new site). */
export const withoutDeadPagers = (blocks: ContentBlock[]) => blocks.filter((b) => !isDeadPager(b));

/** Turns an old-site link to a migrated page into the new route; other links stay as they are. */
function localHref(href: string): string {
  const m = /^https?:\/\/(?:www\.)?trustbank\.uz\/(?:ru\/)?([^?#]+?)\/?$/.exec(href);
  return m && LEGACY_PAGES[m[1]]?.path ? LEGACY_PAGES[m[1]].path! : href;
}

/** A detail page as a feed item: its first photo and the date its text starts with. */
function detailItem(key: string): FeedItem | null {
  const p = LEGACY_PAGES[key];
  if (!p?.path) return null;
  const text = p.blocks.flatMap((b) => (b.type === "text" ? b.paragraphs : []));
  const date = text.find((t) => parseLegacyDate(t)) ?? "";
  const image = p.blocks.find((b): b is Extract<ContentBlock, { type: "gallery" }> => b.type === "gallery")?.images[0]?.src;
  return { title: p.title, href: p.path, date, iso: parseLegacyDate(date), image };
}

/**
 * Splits a list page into feed items and the remaining blocks; `null` when the page is not a feed
 * (fewer than 2 dated linked headings, or mostly undated ones). For Russian, the migrated detail pages of the section that the
 * scraped first page of the list did not show are added, so older news are reachable too.
 */
export function extractFeed(pageKey: string, blocks: ContentBlock[], lang: Language): { items: FeedItem[]; rest: ContentBlock[] } | null {
  const items: FeedItem[] = [];
  const rest: ContentBlock[] = [];
  let image: string | undefined;
  let date = "";
  let current: FeedItem | null = null;

  for (const b of blocks) {
    if (isFilterText(b) || isDeadPager(b)) continue;
    if (b.type === "gallery" && b.images.length === 1) {
      image = b.images[0].src;
      current = null;
      continue;
    }
    if (b.type === "text" && b.paragraphs.length === 1 && parseLegacyDate(b.paragraphs[0])) {
      date = b.paragraphs[0].trim();
      current = null;
      continue;
    }
    if (b.type === "heading" && b.href && !b.href.startsWith("#")) {
      current = { title: b.text, href: localHref(b.href), date, iso: parseLegacyDate(date), image };
      items.push(current);
      image = undefined;
      date = "";
      continue;
    }
    if (b.type === "text" && current) {
      const summary = b.paragraphs.join(" ").trim();
      if (summary && summary !== current.title && !current.summary) current.summary = summary;
      continue;
    }
    // a lone date / photo that belongs to no item: keep it with the other content
    rest.push(b);
  }
  // a feed is a list of dated items; pages with mostly undated links (e.g. meeting documents) stay as they are
  const dated = items.filter((i) => i.iso).length;
  if (dated < 2 || dated < items.length * 0.8) return null;

  if (lang === "ru") {
    const seen = new Set(items.map((i) => i.href));
    for (const key of legacyDetailKeys(pageKey)) {
      const it = detailItem(key);
      if (it && it.iso && !seen.has(it.href)) {
        items.push(it);
        seen.add(it.href);
      }
    }
  }
  // newest first; the old site's order for the same day (stable sort)
  items.sort((a, b) => (b.iso || "").localeCompare(a.iso || ""));
  return { items, rest };
}

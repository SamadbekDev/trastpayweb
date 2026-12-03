import type { NewsItem, NewsType } from "@/types/pageConfig";

/** Base path of the article pages (app/press-tsentr/novosti/[id]). */
export const NEWS_BASE = "/press-tsentr/novosti";

export const NEWS_TYPES: NewsType[] = ["news", "announcement", "property"];

export const newsType = (item: Pick<NewsItem, "type">): NewsType => item.type ?? "news";

/** The CMS link when the editor set one, otherwise the item's own page on the site. */
export function newsHref(item: Pick<NewsItem, "id" | "href">): string {
  const own = item.href?.trim();
  if (own && own !== "#") return own;
  return `${NEWS_BASE}/${encodeURIComponent(item.id)}`;
}

/** Editors write plain text; a blank line starts a new paragraph. */
export function newsParagraphs(text: string | undefined): string[] {
  return (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

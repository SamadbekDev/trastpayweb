import { getPageSection } from "@/api/pageService";
import type { PageSectionContent, PageSectionKey } from "@/types/pages";
import { localizeDeep } from "@/utils/localizeDeep";
import type { Language } from "@/types/pageConfig";

/** Server side: the CMS page section, or null when the API is unavailable (the client then retries). */
export async function loadPageSection(key: PageSectionKey): Promise<Record<string, unknown> | null> {
  try {
    return await getPageSection(key);
  } catch {
    return null;
  }
}

/** Server side, one language (metadata, route lookups). */
export async function loadLocalizedSection<K extends PageSectionKey>(
  key: K,
  lang: Language = "ru"
): Promise<PageSectionContent[K] | null> {
  const raw = await loadPageSection(key);
  return raw ? (localizeDeep(raw, lang) as unknown as PageSectionContent[K]) : null;
}

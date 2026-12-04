import { cache } from "react";
import { apiFetch } from "@/api/client";
import type { SiteImages } from "@/utils/siteImage";

export { siteImageUrl, type SiteImages } from "@/utils/siteImage";

/**
 * Published «Изображения сайта», once per request. Never throws: without the API
 * the pages render without these pictures (there are no bundled copies).
 */
export const getSiteImages = cache(async (): Promise<SiteImages> => {
  try {
    const res = await apiFetch("/content/published/site-images");
    if (!res.ok) return {};
    const data = (await res.json()) as { content?: SiteImages };
    return data.content && typeof data.content === "object" ? data.content : {};
  } catch {
    return {};
  }
});

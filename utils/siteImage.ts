import { getMediaUrl } from "@/utils/mediaHelper";

/** «Изображения сайта» (CMS section siteImages): slot id → media URL/id. */
export type SiteImages = Record<string, string>;

/** URL of one slot ("" when the slot is empty). */
export function siteImageUrl(images: SiteImages, id: string): string {
  const v = images[id];
  return v ? getMediaUrl(v, "") : "";
}

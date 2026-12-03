import { getMediaUrl } from "@/utils/mediaHelper";

/** One item per non-empty line (vacancy requirements); leading «-», «•» are dropped. */
export function textLines(text: string | undefined): string[] {
  return (text ?? "")
    .split(/\r?\n/)
    .map((l) => l.replace(/^[-•–]\s*/, "").trim())
    .filter(Boolean);
}

/**
 * «DOCX» / «PDF» / «XLSX» from a file link, for badges. CMS uploads are served by id
 * (`/api/media/<id>?name=Анкета.docx`), so the `name` parameter wins over the path.
 */
export function fileKind(href: string | undefined): string {
  const [path, query = ""] = (href ?? "").split("#")[0].split("?");
  const name = new URLSearchParams(query).get("name") || path;
  const m = name.match(/\.([a-z0-9]{2,4})$/i);
  return m ? m[1].toUpperCase() : "";
}

/**
 * A CMS file / link → URL for the site. Uploads saved with the API's local origin go through
 * this site's /api proxy and bare media ids are resolved (getMediaUrl); mailto:/tel: stay as is.
 */
export function fileHref(href: string | undefined): string {
  const h = href?.trim() ?? "";
  if (!h || h === "#") return "";
  if (/^(mailto:|tel:)/i.test(h)) return h;
  return getMediaUrl(h, "");
}

import type { Metadata } from "next";
import { invGroup, invHref, invPage } from "@/data/investorsNav";

/** `generateMetadata`-free helper for the static routes `app/aktsioneram/<slug>/page.tsx`. */
export function investorsMetadata(slug: string): Metadata {
  const page = invPage(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: `${page.subtitle} ${invGroup(page.group).title} — Акционерам и инвесторам, ЧАБ «Трастбанк».`,
    alternates: { canonical: invHref(slug) },
  };
}

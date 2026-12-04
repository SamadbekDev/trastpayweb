"use client";

import { createContext, useContext, type ReactNode } from "react";
import { siteImageUrl, type SiteImages } from "@/utils/siteImage";

const SiteImagesContext = createContext<SiteImages>({});

/** Hands the CMS «Изображения сайта» (loaded once in the root layout) to client components. */
export function SiteImagesProvider({ images, children }: { images: SiteImages; children: ReactNode }) {
  return <SiteImagesContext.Provider value={images}>{children}</SiteImagesContext.Provider>;
}

/** URL of a CMS picture slot, "" when the slot is empty. */
export function useSiteImage(id: string): string {
  return siteImageUrl(useContext(SiteImagesContext), id);
}

/** All slots — for components that pick a slot per item. */
export function useSiteImages(): (id: string) => string {
  const images = useContext(SiteImagesContext);
  return (id) => siteImageUrl(images, id);
}

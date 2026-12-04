"use client";
/* eslint-disable @next/next/no-img-element -- CMS media, served by dashboard-api */

import type { ImgHTMLAttributes } from "react";
import { useSiteImage } from "@/components/SiteImagesProvider";

/** <img> of a CMS «Изображения сайта» slot; renders nothing while the slot is empty. Usable from server components. */
export function SiteImage({ id, alt = "", ...props }: { id: string } & Omit<ImgHTMLAttributes<HTMLImageElement>, "src">) {
  const src = useSiteImage(id);
  return src ? <img src={src} alt={alt} {...props} /> : null;
}

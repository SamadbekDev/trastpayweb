"use client";

import { useState } from "react";
import Link from "next/link";
import { useSiteBranding } from "@/components/SiteBranding";
import { getMediaUrl } from "@/utils/mediaHelper";

type BrandLogoProps = {
  src?: string;
  alt?: string;
  href?: string;
  className?: string;
  priority?: boolean;
  link?: boolean;
};

/**
 * Shared Trastbank vector mark — aligned cleanly with the 64px top navigation bar.
 * Falls back to crisp local `/logo.svg` if CMS logo is missing or fails to load.
 */
export default function BrandLogo({
  src,
  alt,
  href = "/",
  className = "",
  priority = false,
  link = true,
}: BrandLogoProps) {
  const branding = useSiteBranding();
  const [failed, setFailed] = useState(false);

  const rawLogo = src?.trim() || branding.logo?.trim() || "/logo.svg";
  const resolved = failed ? "/logo.svg" : getMediaUrl(rawLogo, "/logo.svg");
  const logoSrc =
    !resolved || resolved.includes("placehold.co") ? "/logo.svg" : resolved;
  const logoAlt = alt?.trim() || branding.logoText || "TRASTBANK";

  const image = (
    <span
      className={`flex h-12 shrink-0 items-center justify-start pr-2 ${className}`.trim()}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- crisp vector SVG logo without rasterization */}
      <img
        src={logoSrc}
        alt={logoAlt}
        width={74}
        height={32}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        onError={() => {
          if (!failed && logoSrc !== "/logo.svg") setFailed(true);
        }}
        className="h-[30px] w-auto max-w-[110px] object-contain object-left select-none"
      />
    </span>
  );

  if (!link) return image;

  return (
    <Link
      href={href}
      className="flex shrink-0 items-center"
      aria-label={logoAlt}
    >
      {image}
    </Link>
  );
}

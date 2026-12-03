"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { FooterConfig } from "@/types/pageConfig";
import { getMediaUrl } from "@/utils/mediaHelper";
import { StoreMark } from "@/components/ui/StoreLogos";

/** Horizontal inset on desktop; `home` lines the footer up with the home page sections (60px). */
const GUTTER = {
  default: "lg:px-10",
  home: "lg:px-[60px]",
} as const;

interface FooterProps {
  config?: FooterConfig;
  gutter?: keyof typeof GUTTER;
  /** Optional artwork behind the footer content (the home page designs put their ornament + dolphin here). */
  decor?: ReactNode;
}

function detectStorePlatform(label: string, url: string, index: number): "apple" | "android" {
  const hay = `${label} ${url}`.toLowerCase();
  if (/(apple|ios|app\s*store|iphone|apps\.apple)/.test(hay)) return "apple";
  if (/(android|google|play\.google|play\s*market|apk)/.test(hay)) return "android";
  return index === 0 ? "apple" : "android";
}

export default function Footer({ config, gutter = "default", decor }: FooterProps) {
  if (!config) return null;

  return (
    <footer
      className={`w-full bg-[#004B7C] text-white/87${decor ? " relative isolate overflow-hidden" : ""}`}
      data-ftr={decor ? "" : undefined}
    >
      {decor}
      <div
        className={`mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 pt-8 pb-[calc(2rem+var(--tb-dock-h,0px))] md:px-8 lg:pt-10 lg:pb-[calc(2.5rem+var(--tb-dock-h,0px))] ${GUTTER[gutter]}${decor ? " relative z-[1]" : ""}`}
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-10 lg:grid-cols-4 [&>*]:min-w-0">
          {/* Contacts + social */}
          <div className="flex flex-col gap-8 py-2">
            {config.phones.map((phone) => (
              <div key={phone.id} className="flex flex-col gap-1">
                <a
                  href={`tel:${phone.number.replace(/\s/g, "")}`}
                  className="inline-flex min-h-11 items-center self-start text-[16px] font-medium leading-6 hover:text-white lg:min-h-0"
                >
                  {phone.number}
                </a>
                {phone.note ? (
                  <p className="text-[12px] leading-4 tracking-[0.4px]">{phone.note}</p>
                ) : null}
              </div>
            ))}

            <div className="flex flex-col">
              {config.socialLabel ? (
                <p className="pb-3 text-[14px] leading-5">{config.socialLabel}</p>
              ) : null}
              <div className="flex flex-wrap items-center gap-3">
                {config.social.map((s) => {
                  // the CMS may store an uploaded image or just a network name («telegram»)
                  const raw = (s.icon ?? "").trim();
                  const icon = /[/.]/.test(raw) ? raw : "";
                  return (
                    <Link
                      key={s.id}
                      href={s.href}
                      aria-label={s.label}
                      className={
                        icon
                          ? "flex h-11 w-11 items-center justify-center rounded-full p-1.5 transition-opacity hover:opacity-80 lg:h-6 lg:w-6 lg:p-0"
                          : "flex h-11 w-11 items-center justify-center rounded-full bg-white/87 text-[12px] font-bold text-[#004B7C] transition hover:bg-white lg:h-6 lg:w-6 lg:text-[9px]"
                      }
                    >
                      {icon ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={getMediaUrl(icon)}
                          alt={s.label}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        s.label.slice(0, 2).toUpperCase()
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Link columns */}
          {config.columns.map((col) => (
            <div key={col.id} className="flex flex-col">
              {col.title ? (
                <p className="pb-2 text-[14px] font-medium leading-5">{col.title}</p>
              ) : null}
              <ul className="flex flex-col">
                {col.links.map((link) => (
                  <li key={link.id} className="lg:py-2">
                    <Link
                      href={link.href}
                      className="flex min-h-11 items-center break-words py-1 text-[14px] leading-5 transition-colors hover:text-white lg:inline lg:min-h-0 lg:py-0"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Mobile / QR */}
          <div className="flex flex-col">
            {config.mobileTitle ? (
              <p className="pb-4 text-[16px] font-medium leading-6">{config.mobileTitle}</p>
            ) : null}
            {/* Mobile: Android & Apple buttons instead of QR */}
            <div className="flex flex-wrap justify-center gap-3 md:hidden">
              {config.qr.map((item, idx) => {
                const url = (item.url ?? "").trim();
                const platform = detectStorePlatform(item.label, url, idx);
                const cardClass =
                  "flex min-h-[64px] w-full min-w-0 items-center gap-2.5 rounded-xl px-3 py-2.5 min-[360px]:w-[calc(50%-6px)]";
                const content = (
                  <>
                    <span className="flex min-w-0 items-center gap-3 text-[17px] leading-6 text-white" title={item.label || undefined}>
                      <StoreMark platform={platform === "apple" ? "apple" : "android"} size={36} />
                    </span>
                  </>
                );
                return url ? (
                  <a
                    key={item.id}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${cardClass} bg-white/15 transition hover:bg-white/25`}
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={item.id}
                    className={`${cardClass} bg-white/10`}
                  >
                    {content}
                  </div>
                );
              })}
            </div>
            {/* Desktop / tablet: QR codes */}
            <div className="hidden flex-col gap-4 md:flex">
              {config.qr.map((item, idx) => {
                const url = (item.url ?? "").trim();
                const platform = detectStorePlatform(item.label, url, idx);
                return (
                  <div key={item.id} className="flex items-center gap-4">
                    {url ? (
                      <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded bg-white/87 p-1">
                        <QRCodeSVG value={url} size={64} level="M" aria-label={item.label} />
                      </div>
                    ) : null}
                    <span className="flex min-w-0 items-center gap-3 text-[18px] leading-6 text-white" title={item.label || undefined}>
                      <StoreMark platform={platform === "apple" ? "apple" : "android"} size={40} />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="max-w-[1360px] text-[12px] leading-4 tracking-[0.4px]">
          <p>{config.copyright}</p>
          {config.license ? <p className="mt-1">{config.license}</p> : null}
        </div>
      </div>
    </footer>
  );
}

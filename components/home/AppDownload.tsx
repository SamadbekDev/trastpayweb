"use client";
/* eslint-disable @next/next/no-img-element -- CMS media and local artwork, same as the rest of the home page (unoptimized) */

import { useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import type { AppBannerConfig } from "@/api/pageService";
import { useAppBannerConfig } from "@/hooks/useAppBannerConfig";
import { useLang } from "@/hooks/useLang";
import type { Language } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import { getMediaUrl } from "@/utils/mediaHelper";
import { usePrefersReducedMotion } from "./shared/motion";
import { splitAccent, t } from "./shared/text";
import { Icon } from "./shared/icons";
import { DolphinSwim } from "./shared/Dolphin";
import { Naqsh } from "./shared/Naqsh";
import { StoreMark } from "@/components/ui/StoreLogos";

/** App screens of Trastpay (two phones) — the default picture of the download block. */
export const APP_SHOT = "/images/offers/trastpay.webp";

export type AppStore = { id: string; label: string; url: string; platform?: string };

export type AppDownloadData = {
  eyebrow: string;
  title: string;
  text?: string;
  cta: string;
  /** Main button + QR target. */
  href: string;
  stores: AppStore[];
  qrText: string;
  image: string;
};

const real = (href?: string | null) => {
  const h = href?.trim();
  return h && h !== "#" ? h : "";
};

/** Store icon: explicit platform first, then the label / link («iOS», apps.apple.com → apple). */
function storeIcon(s: AppStore) {
  const hint = `${s.platform ?? ""} ${s.label} ${s.url}`.toLowerCase();
  return /ios|apple|iphone/.test(hint) ? ("apple" as const) : ("android" as const);
}

/** The CMS app banner (`/content/published/app-banner`) → the download block's data. */
export function appDownloadFromBanner(
  b: AppBannerConfig | null | undefined,
  lang: Language,
  fallback?: Partial<AppDownloadData>,
): AppDownloadData {
  const L = (v: unknown) => getLocalizedText(v as never, lang);
  const stores =
    b?.stores?.length
      ? b.stores
          .map((s) => ({ id: s.id, platform: s.platform, label: L(s.label), url: s.url?.trim() }))
          .filter((s) => s.label && s.url)
      : fallback?.stores ?? [];
  return {
    eyebrow: L(b?.eyebrow) || fallback?.eyebrow || "Trastpay",
    title: L(b?.title) || fallback?.title || "",
    text: L(b?.text) || fallback?.text,
    cta: L(b?.primary) || fallback?.cta || t(lang, "download"),
    href: real(b?.primaryHref) || real(fallback?.href) || stores[0]?.url || "https://trastbank.uz/app",
    stores,
    qrText: L(b?.qrText) || fallback?.qrText || t(lang, "scanQr"),
    image: b?.phonesImage?.trim() ? getMediaUrl(b.phonesImage) : fallback?.image || APP_SHOT,
  };
}

/**
 * «Мобильное приложение на ваш смартфон» — the blue download block of the main page (big 3D phones, store buttons,
 * QR). Needs the .hv1.hv4 root (home.css), i.e. the home page or any PageShell page.
 */
export function AppDownload({ data, id = "hv1-trastpay", alt = false }: { data: AppDownloadData; id?: string; alt?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  if (!data.title) return null;
  const { head, tail } = splitAccent(data.title);

  // the phones turn slightly towards the pointer (calm 3D, like the hero cards)
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = stage.current?.querySelector<HTMLElement>(".app4__device");
    if (!el || reduced || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const cx = (e.clientX - r.left) / r.width - 0.5;
    const cy = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(cx * 12).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-cy * 8).toFixed(2)}deg`);
  };
  const onLeave = () => {
    const el = stage.current?.querySelector<HTMLElement>(".app4__device");
    el?.style.setProperty("--ry", "0deg");
    el?.style.setProperty("--rx", "0deg");
  };

  return (
    <section className={`tb-section${alt ? " tb-section--alt" : ""}`} id={id}>
      <div className="tb-container">
        <div className="app4" data-rv onPointerMove={onMove} onPointerLeave={onLeave}>
          <Naqsh kind="girih" side="left" size="lg" className="nq--on-deep" />
          <DolphinSwim className="dsw--app" withCurrent />
          <div className="app4__text">
            <span className="tb-eyebrow is-light">{data.eyebrow}</span>
            <h2 className="app4__title">
              {head} <span className="app4__accent">{tail}</span>
            </h2>
            {data.text && <p className="app4__lead">{data.text}</p>}
            <div className="app4__cta">
              <a className="tb-btn tb-btn--sun" href={data.href} target="_blank" rel="noopener noreferrer">
                {data.cta}
                <span className="tb-arrow">
                  <Icon name="arrow" />
                </span>
              </a>
              {data.stores.map((s) => (
                <a key={s.id} className="app4__store" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label.trim()} title={s.label.trim()}>
                  <StoreMark platform={storeIcon(s)} />
                </a>
              ))}
            </div>
            <a className="app4__qr" href={data.href} target="_blank" rel="noopener noreferrer">
              <span className="app4__qrcode">
                <QRCodeSVG value={data.href} size={64} bgColor="#ffffff" fgColor="#0039b3" level="M" />
              </span>
              <span>{data.qrText}</span>
            </a>
          </div>

          <div className="app4__stage" ref={stage} aria-hidden>
            <span className="app4__light" />
            <div className="app4__device">
              <img src={data.image} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The same block on the inner pages (credits, transfers…): content from the shared CMS app banner
 * (`/content/published/app-banner`), the page's own texts only as a fallback while it loads.
 */
export function SharedAppDownload({ fallback, alt, id = "app" }: { fallback?: Partial<AppDownloadData>; alt?: boolean; id?: string }) {
  const lang = useLang();
  const banner = useAppBannerConfig();
  return <AppDownload id={id} alt={alt} data={appDownloadFromBanner(banner, lang, fallback)} />;
}

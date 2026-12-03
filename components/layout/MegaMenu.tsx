"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "@/components/ui/SkeletonImage";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Search, Smartphone, Globe, CreditCard, X } from "lucide-react";
import {
  CORPORATE_MEGA_MENU_COLUMNS,
  INVESTORS_MEGA_MENU_COLUMNS,
  MEGA_MENU_COLUMNS,
} from "@/data/megaMenu";
import { useSiteBranding } from "@/components/SiteBranding";
import { useLang } from "@/hooks/useLang";
import { tr } from "@/i18n/tr";
import { NAV_DICT } from "@/i18n/dict/nav";
import { ABOUT_MENU, MORE_MENU, SALE_LINK, t as l10n } from "@/components/layout/HeaderSiteMenu";

type MegaMenuProps = {
  open: boolean;
  onClose: () => void;
  logoSrc?: string;
  phone?: string;
};

const AUDIENCE_TABS = [
  { id: "individuals", label: "Физическим лицам", labelUz: "Jismoniy shaxslarga", labelEn: "Private Clients" },
  { id: "corporate", label: "Корпоративным клиентам", labelUz: "Korporativ mijozlarga", labelEn: "Corporate Clients" },
  { id: "investors", label: "Акционерам и инвесторам", labelUz: "Aksiyador va investorlarga", labelEn: "Shareholders & Investors" },
] as const;

/** The site top-row «О банке ▾» / «Еще ▾» menus as extra tabs of the menu (mobile selector and desktop tab row) */
const EXTRA_TABS = [
  { id: "about", label: ABOUT_MENU.label.ru, labelUz: ABOUT_MENU.label.uz, labelEn: ABOUT_MENU.label.en },
  { id: "more", label: "Еще", labelUz: "Yana", labelEn: "More" },
] as const;
const MENU_TABS = [...AUDIENCE_TABS, ...EXTRA_TABS];

type MenuTabId = (typeof MENU_TABS)[number]["id"];
type MenuColumn = { id: string; title: string; links: { label: string; href: string; external?: boolean }[] };

export default function MegaMenu({
  open,
  onClose,
  logoSrc,
  phone = "1287",
}: MegaMenuProps) {
  const branding = useSiteBranding();
  const lang = useLang();
  const t = (s: string) => tr(lang, s, NAV_DICT);
  const pathname = usePathname();
  const [audience, setAudience] = useState<MenuTabId>("individuals");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileAudienceOpen, setMobileAudienceOpen] = useState(false);
  const [mobileAppsOpen, setMobileAppsOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      if (pathname?.startsWith("/biznes")) {
        setAudience("corporate");
      } else if (pathname?.startsWith("/aktsioneram")) {
        setAudience("investors");
      } else {
        setAudience("individuals");
      }
    } else {
      setSearchOpen(false);
      setSearchQuery("");
      setMobileAudienceOpen(false);
      setMobileAppsOpen(false);
    }
  }, [open, pathname]);

  useEffect(() => {
    if (!open) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    // lets fixed overlays (e.g. the docked rates ticker) step aside while the menu is open
    document.documentElement.setAttribute("data-menu-open", "");
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      document.documentElement.removeAttribute("data-menu-open");
    };
  }, [open]);

  useEffect(() => {
    if (searchOpen) {
      const id = requestAnimationFrame(() => searchInputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
    setSearchQuery("");
  }, [searchOpen]);

  const mark = logoSrc?.trim() || branding.logo || "/logo.svg";
  const columns: readonly MenuColumn[] = useMemo(() => {
    if (audience === "about") {
      return [
        {
          id: "about",
          title: l10n(ABOUT_MENU.label, lang),
          links: [
            { label: l10n(ABOUT_MENU.label, lang), href: ABOUT_MENU.href },
            ...ABOUT_MENU.items.map((i) => ({ label: l10n(i.label, lang), href: i.href, external: i.external })),
          ],
        },
      ];
    }
    if (audience === "more") {
      return [
        {
          id: "sale",
          title: l10n(SALE_LINK.label, lang),
          links: [{ label: l10n(SALE_LINK.label, lang), href: SALE_LINK.href }],
        },
        ...MORE_MENU.map((s) => ({
          id: s.key,
          title: l10n(s.label, lang),
          links: [
            { label: l10n(s.label, lang), href: s.href },
            ...s.items.map((i) => ({ label: l10n(i.label, lang), href: i.href, external: i.external })),
          ],
        })),
      ];
    }
    return audience === "corporate"
      ? CORPORATE_MEGA_MENU_COLUMNS
      : audience === "investors"
        ? INVESTORS_MEGA_MENU_COLUMNS
        : MEGA_MENU_COLUMNS;
  }, [audience, lang]);

  const filteredColumns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return columns;
    return columns
      .map((col) => {
        const colTitle = tr(lang, col.title, NAV_DICT);
        const titleMatches = colTitle.toLowerCase().includes(q);
        const matchingLinks = titleMatches
          ? col.links
          : col.links.filter((link) => {
              const linkLabel = tr(lang, link.label, NAV_DICT);
              return linkLabel.toLowerCase().includes(q);
            });
        return { ...col, links: matchingLinks };
      })
      .filter((col) => col.links.length > 0);
  }, [columns, searchQuery, lang]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            key="mega-backdrop"
            type="button"
            aria-label={t("Закрыть меню")}
            className="fixed inset-0 z-40 cursor-default bg-black/25"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={onClose}
          />

          <div className="pointer-events-none fixed inset-0 z-50 flex flex-col lg:absolute lg:inset-x-0 lg:bottom-auto lg:top-2.5 lg:flex-row lg:justify-center lg:px-4 xl:px-8">
            <motion.nav
              key="mega-panel"
              aria-label={
                MENU_TABS.find((t) => t.id === audience)?.label ||
                t("Навигация")
              }
              className="pointer-events-auto flex h-full w-full flex-col overflow-hidden bg-white lg:h-auto lg:max-w-[1440px] lg:gap-6 lg:rounded-[40px] lg:px-8 lg:pb-8 lg:pt-6 lg:shadow-[0_24px_80px_rgba(17,12,48,0.18)]"
              initial={{ opacity: 0, y: -18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Mobile Top Bar (Sberbank-style) */}
              <div className="relative flex shrink-0 flex-col gap-3 bg-gradient-to-b from-[#EAF2FF] via-[#F4F8FF] to-white px-4 pt-3 pb-3 lg:hidden">
                {/* Row 1: Brand pill + Online Banking split button + Close */}
                <div className="flex items-center gap-2">
                  <Link
                    href="tel:1287"
                    className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[14px] px-2.5 shadow-[0_2px_10px_rgba(18,56,140,0.18)] min-[375px]:px-3"
                    style={{
                      background:
                        "linear-gradient(100.51deg, #2D6EE3 -14.62%, #12388C 112.09%)",
                    }}
                  >
                    <span className="relative h-[16px] w-[38px] shrink-0">
                      <Image
                        src={mark}
                        alt="TRASTBANK"
                        fill
                        unoptimized
                        className="object-contain object-left brightness-0 invert"
                      />
                    </span>
                    {/* < 360px only the logo fits next to the split button (the pill still dials the phone) */}
                    <span className="hidden h-4 w-px rounded-sm bg-white/50 min-[360px]:block" />
                    <span className="hidden text-[14px] font-semibold leading-5 text-white min-[360px]:inline">
                      {phone}
                    </span>
                  </Link>

                  <div className="relative flex min-w-0 flex-1">
                    <div
                      className="flex h-11 w-full items-center overflow-hidden rounded-[14px] shadow-[0_2px_10px_rgba(18,56,140,0.18)]"
                      style={{
                        background:
                          "linear-gradient(100.51deg, #2D6EE3 -14.62%, #12388C 112.09%)",
                      }}
                    >
                      <Link
                        href="/servisy"
                        onClick={onClose}
                        className="flex h-full min-w-0 flex-1 items-center justify-center px-2.5 text-[13px] font-medium leading-4 text-white"
                      >
                        <span className="truncate">
                          {lang === "uz"
                            ? "Onlayn banking"
                            : lang === "en"
                              ? "Online Banking"
                              : "Онлайн банкинг"}
                        </span>
                      </Link>
                      <button
                        type="button"
                        aria-label={t("Сервисы и приложения")}
                        aria-expanded={mobileAppsOpen}
                        onClick={() => {
                          setMobileAudienceOpen(false);
                          setMobileAppsOpen((v) => !v);
                        }}
                        className="flex h-full w-11 shrink-0 cursor-pointer items-center justify-center border-l border-white/25 text-white"
                      >
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${
                            mobileAppsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {mobileAppsOpen && (
                      <div className="absolute right-0 top-full z-30 mt-2 w-[230px] max-w-[calc(100vw-32px)] rounded-2xl border border-black/5 bg-white p-2 shadow-[0_14px_36px_rgba(17,12,48,0.16)]">
                        <p className="px-3 py-1.5 text-[12px] font-medium text-[#8B95A5]">
                          {lang === "uz"
                            ? "Onlayn xizmatlar"
                            : lang === "en"
                              ? "Online services"
                              : "Онлайн сервисы"}
                        </p>
                        <Link
                          href="/servisy"
                          onClick={onClose}
                          className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 py-2 text-[14px] font-medium text-[#110C30] hover:bg-[#F0F7FF]"
                        >
                          <Globe size={17} className="text-[#2D6EE3]" />
                          <span>{t("Интернет-банк")}</span>
                        </Link>
                        <Link
                          href="/servisy#trastpay"
                          onClick={onClose}
                          className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 py-2 text-[14px] font-medium text-[#110C30] hover:bg-[#F0F7FF]"
                        >
                          <Smartphone size={17} className="text-[#2D6EE3]" />
                          <span>Trastpay</span>
                        </Link>
                        <Link
                          href="/karty"
                          onClick={onClose}
                          className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 py-2 text-[14px] font-medium text-[#110C30] hover:bg-[#F0F7FF]"
                        >
                          <CreditCard size={17} className="text-[#2D6EE3]" />
                          <span>{t("Заказать карту")}</span>
                        </Link>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    aria-label={t("Закрыть")}
                    onClick={onClose}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[14px] bg-white text-[#110C30] shadow-[0_2px_10px_rgba(17,12,48,0.08)]"
                  >
                    <X size={20} strokeWidth={2} />
                  </button>
                </div>

                {/* Row 2: Search input card */}
                <label className="flex h-12 w-full items-center gap-3 rounded-[16px] bg-white px-4 shadow-[0_2px_12px_rgba(17,12,48,0.06)] focus-within:ring-2 focus-within:ring-[#2D6EE3]/25">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t("Поиск")}
                    className="w-full min-w-0 bg-transparent text-[16px] font-normal leading-[22px] text-[#110C30] outline-none placeholder:font-normal placeholder:text-[#8B95A5] [&::-webkit-search-cancel-button]:hidden"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      aria-label={t("Очистить поиск")}
                      onClick={() => setSearchQuery("")}
                      className="-mr-2 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#8B95A5]"
                    >
                      <X size={16} strokeWidth={2} />
                    </button>
                  ) : (
                    <Search size={20} className="shrink-0 text-[#110C30]" strokeWidth={1.9} />
                  )}
                </label>

                {/* Row 3: Audience dropdown selector */}
                <div className="relative">
                  <button
                    type="button"
                    aria-expanded={mobileAudienceOpen}
                    onClick={() => {
                      setMobileAppsOpen(false);
                      setMobileAudienceOpen((v) => !v);
                    }}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 py-1 text-[15px] font-semibold leading-5 text-[#110C30]"
                  >
                    <span>
                      {(() => {
                        const activeTab = MENU_TABS.find((tab) => tab.id === audience) ?? MENU_TABS[0];
                        return lang === "uz"
                          ? activeTab.labelUz
                          : lang === "en"
                            ? activeTab.labelEn
                            : activeTab.label;
                      })()}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-[#5B6472] transition-transform duration-200 ${
                        mobileAudienceOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileAudienceOpen && (
                    <div className="absolute left-0 top-full z-30 mt-2 w-[280px] max-w-[calc(100vw-32px)] rounded-2xl border border-black/5 bg-white p-2 shadow-[0_14px_36px_rgba(17,12,48,0.16)]">
                      {MENU_TABS.map((tab) => {
                        const active = audience === tab.id;
                        const label =
                          lang === "uz" ? tab.labelUz : lang === "en" ? tab.labelEn : tab.label;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                              setAudience(tab.id);
                              setMobileAudienceOpen(false);
                            }}
                            className={`flex min-h-11 w-full cursor-pointer items-center rounded-xl px-3.5 py-2.5 text-left text-[15px] font-medium transition-colors ${
                              active
                                ? "border border-[#110C30] bg-[#F8FAFC] font-semibold text-[#110C30]"
                                : "text-[#110C30] hover:bg-[#F4F6FA]"
                            }`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Desktop Top bar — Figma Nav */}
              <div className="hidden w-full flex-col py-3 lg:flex">
                <div className="flex w-full flex-nowrap items-center gap-3 rounded-[20px] bg-white px-2 py-1.5 shadow-[0_0_24px_rgba(6,52,123,0.12)]">
                  <Link
                    href="tel:1287"
                    className="inline-flex h-[52px] shrink-0 items-center gap-3 rounded-[14px] px-5 2xl:px-[30px]"
                    style={{
                      background:
                        "linear-gradient(100.51deg, #2D6EE3 -14.62%, #12388C 112.09%)",
                    }}
                  >
                    <span className="relative h-[22px] w-[50px] shrink-0">
                      <Image
                        src={mark}
                        alt="TRASTBANK"
                        fill
                        unoptimized
                        className="object-contain object-left brightness-0 invert"
                      />
                    </span>
                    <span className="h-6 w-px rounded-sm bg-white/55" />
                    <span className="text-xl font-medium leading-6 text-white">
                      {phone}
                    </span>
                  </Link>

                  {/* all tabs fit on one row (no scrollbar); if a very narrow desktop still overflows, it scrolls without a visible bar */}
                  <div className="flex min-w-0 flex-1 items-center justify-start gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {MENU_TABS.map((tab) => {
                      const active = audience === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setAudience(tab.id)}
                          className={`inline-flex h-11 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl px-2.5 text-[13px] xl:px-3.5 xl:text-[14px] font-semibold leading-[18px] tracking-[-0.2px] transition-colors ${
                            active
                              ? "bg-[#F0F7FF] text-[#2D6EE3]"
                              : "text-[rgba(38,38,38,0.6)] hover:bg-[#F8FAFC] hover:text-[#262626]"
                          }`}
                        >
                          {lang === "uz" ? tab.labelUz : lang === "en" ? tab.labelEn : tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    aria-label={t("Поиск")}
                    aria-expanded={searchOpen}
                    onClick={() => setSearchOpen((v) => !v)}
                    className={`flex h-[50px] w-[50px] shrink-0 cursor-pointer items-center justify-center rounded-[14px] border transition-colors ${
                      searchOpen
                        ? "border-[#2D6EE3]/30 bg-[#E6F0FF] text-[#2D6EE3]"
                        : "border-[#E8EFEB] bg-[#F0F7FF] text-[#110C30] hover:bg-[#E4F0FF]"
                    }`}
                  >
                    <Search size={20} strokeWidth={2} />
                  </button>

                  <Link
                    href="/servisy"
                    onClick={onClose}
                    aria-label={lang === "uz" ? "Onlayn banking" : lang === "en" ? "Online Banking" : "Онлайн банкинг"}
                    className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-[14px] px-4 text-[18px] xl:px-5 2xl:min-w-[220px] 2xl:px-6 2xl:text-[20px] font-medium leading-6 text-white shadow-[0_1px_12px_rgba(6,52,123,0.08)]"
                    style={{
                      background:
                        "linear-gradient(100.51deg, #2D6EE3 -14.62%, #12388C 112.09%)",
                    }}
                  >
                    {/* < 1280px: icon only, so the tabs get the room */}
                    <span className="hidden truncate xl:inline">
                      {lang === "uz"
                        ? "Onlayn banking"
                        : lang === "en"
                          ? "Online Banking"
                          : "Онлайн банкинг"}
                    </span>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <rect
                        x="6.5"
                        y="3.5"
                        width="11"
                        height="17"
                        rx="2"
                        stroke="white"
                        strokeWidth="1.7"
                      />
                      <path d="M11 17.5h2" stroke="white" strokeWidth="1.7" strokeLinecap="round" />
                    </svg>
                  </Link>

                  <button
                    type="button"
                    aria-label={t("Закрыть")}
                    onClick={onClose}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#110C30] hover:bg-[#F2F4F7]"
                  >
                    <X size={28} strokeWidth={1.8} />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {searchOpen ? (
                    <motion.div
                      key="mega-search-bar"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 62, opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3.5">
                        <label className="flex h-[48px] w-full items-center gap-3 rounded-[14px] border border-[#E2E8F0] bg-[#F8FAFC] px-4 transition-colors focus-within:border-[#2D6EE3] focus-within:bg-white">
                          <Search
                            size={18}
                            className="shrink-0 text-[#9AA6AE]"
                            strokeWidth={1.8}
                          />
                          <input
                            ref={searchInputRef}
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={
                              lang === "uz"
                                ? "Bo‘limlar bo‘yicha qidiruv..."
                                : lang === "en"
                                  ? "Search sections..."
                                  : "Поиск по разделам..."
                            }
                            className="w-full min-w-0 bg-transparent text-[15px] font-normal leading-[20px] text-[#110C30] outline-none placeholder:font-normal placeholder:text-[#9AA6AE]"
                          />
                          {searchQuery ? (
                            <button
                              type="button"
                              aria-label={t("Очистить поиск")}
                              onClick={() => {
                                setSearchQuery("");
                                searchInputRef.current?.focus();
                              }}
                              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#9AA6AE] hover:bg-[#EAEFF8] hover:text-[#110C30]"
                            >
                              <X size={16} strokeWidth={2} />
                            </button>
                          ) : null}
                        </label>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              {/* Columns (scrollable on mobile, grid on desktop) */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-2 pb-[max(24px,env(safe-area-inset-bottom))] lg:overflow-visible lg:p-0">
                <motion.div
                  key={audience}
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:gap-x-6 lg:gap-y-8 xl:grid-cols-6"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06, duration: 0.24, ease: "easeOut" }}
                >
                  {filteredColumns.length > 0 ? (
                    filteredColumns.map((column, columnIndex) => {
                      // a long list («О банке»: ~25 pages) flows into side-by-side columns across the panel
                      // instead of one tall narrow column
                      const wide = column.links.length > 14;
                      return (
                      <motion.div
                        key={column.id}
                        className={`flex w-full flex-col gap-2.5 lg:gap-3 ${wide ? "col-span-full" : "lg:max-w-[184px]"}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.08 + columnIndex * 0.03,
                          duration: 0.22,
                          ease: "easeOut",
                        }}
                      >
                        <h3 className="text-[14px] font-medium leading-5 text-[#8B95A5] lg:text-base lg:font-bold lg:text-[#1A1A1A]">
                          {t(column.title)}
                        </h3>
                        <ul
                          className={
                            wide
                              ? "sm:columns-2 sm:gap-x-6 md:columns-3 lg:columns-4 lg:gap-x-8 xl:columns-5"
                              : "flex flex-col lg:gap-3"
                          }
                        >
                          {column.links.map((link) => (
                            <li key={`${column.id}-${link.href}-${link.label}`} className={wide ? "break-inside-avoid lg:pb-3" : undefined}>
                              <Link
                                href={link.href}
                                onClick={onClose}
                                {...("external" in link && link.external
                                  ? { target: "_blank", rel: "noopener noreferrer" }
                                  : {})}
                                className="block py-[11px] text-[17px] font-medium leading-[22px] text-[#110C30] transition-colors hover:text-[#2D6EE3] lg:py-0 lg:text-[14px] lg:leading-[18px] lg:text-[#7B8088]"
                              >
                                {t(link.label)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                      );
                    })
                  ) : (
                    <p className="col-span-full py-6 text-center text-[15px] font-normal text-[#7B8088]">
                      {lang === "uz"
                        ? `«${searchQuery.trim()}» so‘rovi bo‘yicha hech narsa topilmadi`
                        : lang === "en"
                          ? `Nothing found for «${searchQuery.trim()}»`
                          : `По запросу «${searchQuery.trim()}» ничего не найдено`}
                    </p>
                  )}
                </motion.div>
              </div>
            </motion.nav>
          </div>
        </>
      ) : null}
    </AnimatePresence>
  );
}

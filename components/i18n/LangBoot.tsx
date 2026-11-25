"use client";

import { useEffect } from "react";
import i18n, { readSavedLanguage } from "@/i18n";

/**
 * Pages are prerendered in Russian. After hydration this switches the UI to the
 * language saved in localStorage / cookie, so server HTML and the first client render match.
 */
export default function LangBoot() {
  useEffect(() => {
    const saved = readSavedLanguage();
    if (saved && saved !== i18n.language?.split("-")[0].toLowerCase()) {
      void i18n.changeLanguage(saved);
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key !== "app_lang" || !e.newValue) return;
      const next = e.newValue.split("-")[0].toLowerCase();
      if (["ru", "uz", "en"].includes(next) && next !== i18n.language?.split("-")[0].toLowerCase()) {
        void i18n.changeLanguage(next);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return null;
}

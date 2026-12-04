"use client";

import { useMemo } from "react";
import type { OffersConfig } from "@/types/pageConfig";
import { useLang } from "@/hooks/useLang";
import { useOffersConfig } from "@/hooks/useOffersConfig";
import { offersView } from "./shared/useHomeView";
import { DolphinEmblem } from "./shared/Dolphin";
import { Offers } from "./sections";

/**
 * «Предложения для вас» on any page: the very same slider as on the main page (CMS «Предложения»).
 * Without `config` it loads the offers itself. Needs the .hv1.hv4.hv4-deep root (home page or any PageShell page).
 */
export default function OffersBlock({ config }: { config?: OffersConfig }) {
  const lang = useLang();
  const loaded = useOffersConfig(Boolean(config));
  const source = config ?? loaded ?? undefined;
  const offers = useMemo(() => offersView(source, lang), [source, lang]);
  return <Offers offers={offers} lang={lang} decor={<DolphinEmblem className="de--offers" />} />;
}

"use client";

import { usePageSection } from "@/components/content/PageSectionData";
import BcFaq from "./BcFaq";
import { bcFont } from "./font";
import BcHero from "./BcHero";
import { CatalogTaskTiles } from "./BcInteractive";
import {
  BcAppBanner,
  CatalogGroups,
  CatalogHighlights,
  CatalogLead,
  CatalogPopular,
} from "./CatalogSections";
import { BcH2, BcSection } from "./ui";

/** Type 0 — «Каталог»: Figma frame «Бизнес / Каталог «Кредиты для бизнеса»» (1440×6594). */
export default function BusinessCreditsCatalog() {
  const { hero, faq } = usePageSection("business").credits;
  return (
    <div className={`${bcFont.className} bg-white`}>
      <BcHero {...hero} size="catalog" imageAlt="" />

      <BcSection className="lg:!pt-16">
        <BcH2>Какая задача у бизнеса?</BcH2>
        <div className="mt-6 lg:mt-[30px]">
          <CatalogTaskTiles />
        </div>
      </BcSection>

      <CatalogPopular />
      <CatalogGroups />
      <CatalogHighlights />
      <CatalogLead />
      <BcFaq items={faq.map((f) => ({ q: f.text }))} />
      <BcAppBanner />
    </div>
  );
}

import { CATALOG_FAQ, CATALOG_HERO } from "@/data/businessCredits";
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
  return (
    <div className={`${bcFont.className} bg-white`}>
      <BcHero {...CATALOG_HERO} size="catalog" imageAlt="" />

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
      <BcFaq items={CATALOG_FAQ.map((q) => ({ q }))} />
      <BcAppBanner />
    </div>
  );
}

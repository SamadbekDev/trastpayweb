"use client";

import { CardDetailPageConfig } from "@/types/cards";
import { CARD_VIRTUAL_ONLINE } from "@/data/cardVirtualOnline";
import { useSiteImage } from "@/components/SiteImagesProvider";
import CardDetailHero from "./CardDetailHero";
import OffersBlock from "@/components/home/OffersBlock";
import {
  FactsSection,
  FaqSection,
  OfficesSection,
  StepsSection,
  SuggestedCardsSection,
  VirtualOnlineSection,
} from "@/components/home/page/productSections";
import "@/i18n";

/** One card (/karty/[id]) in the main page's design. Rendered inside PageShell + PageRoot. */
export default function CardDetailView({ config }: { config: CardDetailPageConfig }) {
  const virtualCard = useSiteImage("cards.virtualOnline");
  return (
    <>
      <CardDetailHero config={config} />
      <FactsSection items={config.highlights} />
      <StepsSection title={config.stepsTitle} steps={config.steps} alt />
      <OfficesSection config={config} />
      <SuggestedCardsSection products={config.suggested} alt />
      <VirtualOnlineSection config={{ ...CARD_VIRTUAL_ONLINE, ...config.virtualOnline, image: virtualCard }} />
      <OffersBlock />
      <FaqSection title={config.faqTitle} items={config.faq} alt />
    </>
  );
}

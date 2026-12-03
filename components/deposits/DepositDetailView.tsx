"use client";

import { DepositDetailPageConfig } from "@/types/deposits";
import DepositDetailHero from "./DepositDetailHero";
import OffersCarousel from "@/components/OffersCarousel";
import {
  BenefitsSection,
  DepositCalcSection,
  DocumentsSection,
  FactsSection,
  FaqSection,
  InfoSection,
  OfficesSection,
  StepsSection,
} from "@/components/home/page/productSections";
import "@/i18n";

/** One deposit (/vklady/[id]) in the main page's design. Rendered inside PageShell + PageRoot. */
export default function DepositDetailView({ config }: { config: DepositDetailPageConfig }) {
  return (
    <>
      <DepositDetailHero config={config} />
      <FactsSection title={config.highlightsTitle} items={config.highlights} />
      <BenefitsSection items={config.benefits} alt />
      <StepsSection
        title={config.stepsTitle}
        subtitle={config.stepsSubtitle}
        steps={config.steps}
        cta={config.stepsCta}
        ctaHref={config.stepsCtaHref}
      />
      <DepositCalcSection config={config} alt />
      <InfoSection config={config} />
      <DocumentsSection config={config} alt />
      <OfficesSection
        config={{
          offices: config.offices ?? [],
          atms: config.atms ?? [],
        }}
      />
      {config.offers ? (
        <div className="pg-product-body">
          <OffersCarousel config={config.offers} />
        </div>
      ) : null}
      <FaqSection title={config.faqTitle} items={config.faq} alt />
    </>
  );
}

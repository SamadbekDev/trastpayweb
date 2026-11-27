"use client";

import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import CurrencyConverter from "@/components/CurrencyConverter";
import OffersCarousel from "@/components/OffersCarousel";
import NewsGrid from "@/components/NewsGrid";
import LoanCalculator from "@/components/LoanCalculator";
import Trastpay from "@/components/Trastpay";
import SectionSpacer from "@/components/SectionSpacer";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { HomePageConfig } from "@/types/pageConfig";

export default function HomeContent({ config }: { config: HomePageConfig }) {
  return (
    <div className="bg-[#FAFAFA]">
      {/* Above-the-fold Hero: never deferred or hidden so LCP paints immediately */}
      <Hero config={config.hero} />
      <SectionSpacer />

      {/* ProductGrid may sit near the fold on tall desktops: animate gently without content-visibility */}
      <ScrollReveal>
        <ProductGrid config={config.products} />
      </ScrollReveal>
      <SectionSpacer />

      {/* Strictly below-the-fold sections: refined scroll entrance + deferred offscreen layout/paint */}
      <ScrollReveal deferHeight="420px">
        <CurrencyConverter config={config.currency} />
      </ScrollReveal>
      <SectionSpacer />

      <ScrollReveal deferHeight="760px">
        <LoanCalculator config={config.calculator} />
      </ScrollReveal>
      <SectionSpacer />

      <ScrollReveal deferHeight="460px">
        <NewsGrid config={config.news} />
      </ScrollReveal>
      <SectionSpacer />

      <ScrollReveal deferHeight="480px">
        <OffersCarousel config={config.offers} gutter="home" />
      </ScrollReveal>
      <SectionSpacer />

      <ScrollReveal deferHeight="520px">
        <Trastpay config={config.trastpay} />
      </ScrollReveal>
      <SectionSpacer />
    </div>
  );
}

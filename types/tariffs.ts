import { I18nText } from "@/types/pageConfig";

export type TariffAudience = "individual" | "corporate";

export type TariffText = I18nText | string;

export interface TariffCard {
  id: string;
  title: TariffText;
  href: string;
}

export interface TariffsAudienceContent {
  title: TariffText;
  /** PDF upload or link */
  cards: TariffCard[];
}

export interface TariffsPageConfig {
  individual: TariffsAudienceContent;
  corporate: TariffsAudienceContent;
}

/** Resolved plain-string view model for rendering. */
export interface TariffsAudienceView {
  title: string;
  description: string;
  quickLinksTitle: string;
  quickLinks: { id: string; label: string; href: string }[];
  sectionTitle: string;
  sectionHint: string;
  cards: { id: string; title: string; href: string }[];
}

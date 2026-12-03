import { getCreditById, getCreditsPage } from "@/api/pageService";
import type { CreditPageContent, CreditProduct, CreditsPageConfig, CreditTextItem } from "@/types/credits";
import type { I18nText } from "@/types/pageConfig";
import { AUTO_BRANDS, type AutoBrandSlug } from "./autoBrands";
import { withCatalogDefaults, withCreditDefaults } from "./creditContent";

export interface BrandCredit {
  page: CreditPageContent;
  product?: CreditProduct;
  image?: string;
}

const hasText = (v?: I18nText) => Boolean(v && (v.ru || v.uz || v.en));

function findDealer(dealers: CreditTextItem[], brand: AutoBrandSlug) {
  const meta = AUTO_BRANDS.find((item) => item.slug === brand);
  if (!meta) return undefined;
  return dealers.find((item) => {
    const name = `${item.title.ru} ${item.title.uz} ${item.title.en}`.toLowerCase();
    return (meta.ids as readonly string[]).includes(item.id) || meta.keys.some((key) => name.includes(key));
  });
}

/**
 * The car-loan page of a brand (/kredity/chevrolet …): its own catalog product when there is one, otherwise the auto
 * credit page with the brand's dealer as the hero. Works on the server and on the client; null when nothing fits.
 */
export async function loadBrandCredit(brand: AutoBrandSlug): Promise<BrandCredit | null> {
  let catalog: CreditsPageConfig | null = null;
  try {
    catalog = withCatalogDefaults(await getCreditsPage());
  } catch {
    // related loans are optional
  }
  try {
    const own = await getCreditById(brand);
    if (own?.page) {
      const { page, product } = withCreditDefaults(own, catalog);
      return { page, product, image: page.heroImage };
    }
  } catch {
    // the brand is a dealer on the auto page, not a separate catalog product
  }
  for (const id of ["adm-jizzakh", "auto-new-used"]) {
    try {
      const raw = await getCreditById(id);
      if (!raw?.page) continue;
      const detail = withCreditDefaults(raw, catalog);
      const dealer = findDealer(detail.page.dealers, brand);
      const page = { ...detail.page };
      if (dealer && hasText(dealer.title)) page.heroTitle = dealer.title;
      if (dealer && hasText(dealer.text)) page.heroSubtitle = dealer.text;
      if (dealer?.image) page.heroImage = dealer.image;
      return { page, product: detail.product, image: dealer?.image || detail.page.heroImage || detail.product.image };
    } catch {
      // try the next auto product
    }
  }
  return null;
}

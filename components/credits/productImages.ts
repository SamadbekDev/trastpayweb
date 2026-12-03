import { CreditProduct } from "@/types/credits";
import { creditProductFallback } from "@/utils/figmaAssets";

const SHOWCASE_ORDER = ["golden-house", "ipoteka-refinance", "sharq-bahori", "ipoteka-bank"];

/** Artwork of a product group, for products that have neither a CMS image nor their own Figma artwork. */
const GROUP_FALLBACK: Record<string, string> = {
  auto: "/images/figma/home/product-car-loan.webp",
  mortgage: "/images/figma/home/product-mortgage.webp",
  green: "/images/figma/credits/green-energy.svg",
  overdraft: "/images/figma/credits/overdraft.webp",
  consumer: "/images/figma/credits/universal.webp",
  micro: "/images/figma/credits/micro-income.webp",
  business: "/images/figma/credits/micro-first-step.webp",
};

/** Image from CMS (`product.image` → Mongo media id/url); empty fields fall back to the Figma artwork (by id, then by group). */
export function creditProductImage(product: Pick<CreditProduct, "id" | "title" | "image"> & { groupId?: string }) {
  return (
    product.image?.trim() ||
    creditProductFallback(product.id) ||
    (product.groupId ? GROUP_FALLBACK[product.groupId] : undefined) ||
    "/images/figma/home/product-credits.webp"
  );
}

export function mortgageShowcaseProducts(products: CreditProduct[]) {
  const mortgage = products.filter((product) => product.groupId === "mortgage" || product.template === "mortgage");
  return [...mortgage].sort((a, b) => {
    const ai = SHOWCASE_ORDER.indexOf(a.id);
    const bi = SHOWCASE_ORDER.indexOf(b.id);
    if (ai === -1 && bi === -1) return 0;
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });
}

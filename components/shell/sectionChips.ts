import { HeaderChip } from "@/types/pageConfig";

export type SiteSection = "products" | "tariffs" | "family" | "premium";

export function resolveChipSection(chip: HeaderChip): SiteSection | null {
  const hay = `${chip.label} ${chip.id}`;
  if (/продукт|mahsulot|product/i.test(hay)) {
    return "products";
  }
  if (/тариф|tarif/i.test(hay)) {
    return "tariffs";
  }
  if (/семь|oila|family/i.test(hay)) {
    return "family";
  }
  if (/премиум|premium/i.test(hay)) {
    return "premium";
  }
  return null;
}

export function findChipIdForSection(
  chips: HeaderChip[] | undefined,
  section: SiteSection
): string | undefined {
  return chips?.find((chip) => resolveChipSection(chip) === section)?.id;
}

export function sectionPath(section: SiteSection): string {
  switch (section) {
    case "tariffs":
      return "/tarify";
    case "family":
      return "/dlya-semi";
    case "premium":
      return "/premium";
    default:
      return "/";
  }
}

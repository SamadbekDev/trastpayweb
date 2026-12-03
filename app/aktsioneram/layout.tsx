import type { Metadata } from "next";
import { PageSectionProvider } from "@/components/content/PageSectionData";
import { loadPageSection } from "@/components/content/loadPageSection";

// the CMS content is read on every request (no copy baked in at build time)
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Акционерам и инвесторам",
    template: "%s | ЧАБ «Трастбанк»",
  },
  description:
    "Наблюдательный Совет, структура акционерного капитала, финансовая отчётность, собрания акционеров и дивиденды ЧАБ «Трастбанк» (TRSB).",
};

/** Every page of the section reads its CMS content («investors») from here. */
export default async function Layout({ children }: { children: React.ReactNode }) {
  const initial = await loadPageSection("investors");
  return (
    <PageSectionProvider sectionKey="investors" initial={initial}>
      {children}
    </PageSectionProvider>
  );
}

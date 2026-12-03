import type { Metadata } from "next";
import { PageSectionProvider } from "@/components/content/PageSectionData";
import { loadPageSection } from "@/components/content/loadPageSection";

// the CMS content is read on every request (no copy baked in at build time)
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "О банке «Трастбанк»",
    template: "%s | ЧАБ «Трастбанк»",
  },
  description:
    "История ЧАБ «Трастбанк» с 1994 года, корпоративное управление, рейтинги S&P B+/B, миссия, комплаенс и лицензия ЦБ РУз № 44.",
};

/** Every page of the section reads its CMS content («about») from here. */
export default async function Layout({ children }: { children: React.ReactNode }) {
  const initial = await loadPageSection("about");
  return (
    <PageSectionProvider sectionKey="about" initial={initial}>
      {children}
    </PageSectionProvider>
  );
}

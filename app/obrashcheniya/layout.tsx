import type { Metadata } from "next";
import { PageSectionProvider } from "@/components/content/PageSectionData";
import { loadPageSection } from "@/components/content/loadPageSection";

// the CMS content is read on every request (no copy baked in at build time)
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Обращения граждан и приём руководством",
    template: "%s | ЧАБ «Трастбанк»",
  },
  description:
    "График приёма граждан руководством ЧАБ «Трастбанк», проверка статуса обращения, статистика и уголок потребителя.",
};

/** Every page of the section reads its CMS content («appeals») from here. */
export default async function Layout({ children }: { children: React.ReactNode }) {
  const initial = await loadPageSection("appeals");
  return (
    <PageSectionProvider sectionKey="appeals" initial={initial}>
      {children}
    </PageSectionProvider>
  );
}

import type { Metadata } from "next";
import { PageSectionProvider } from "@/components/content/PageSectionData";
import { loadPageSection } from "@/components/content/loadPageSection";

// the CMS content is read on every request (no copy baked in at build time)
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Корпоративным клиентам и бизнесу",
    template: "%s | ЧАБ «Трастбанк»",
  },
  description:
    "Решения ЧАБ «Трастбанк» для бизнеса: расчётный счёт и РКО, кредиты до 10 млрд сум, лизинг до 24%, банковские гарантии, факторинг, ВЭД и Trust Bank Business.",
};

/** Every page of the section reads its CMS content («business») from here. */
export default async function Layout({ children }: { children: React.ReactNode }) {
  const initial = await loadPageSection("business");
  return (
    <PageSectionProvider sectionKey="business" initial={initial}>
      {children}
    </PageSectionProvider>
  );
}

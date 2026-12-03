"use client";

import Link from "next/link";
import PageShell from "@/components/home/PageShell";
import { Icon, PageHero, PageRoot } from "@/components/home/page/kit";
import { useLang } from "@/hooks/useLang";
import { tr } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import type { HomePageConfig } from "@/types/pageConfig";

/** 404 in the main page's design (app/not-found.tsx passes the server's home config). */
export default function NotFoundPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);

  return (
    <PageShell initialConfig={initialConfig} fallback>
      <PageRoot prefix="nf">
        <PageHero
          crumbs={[{ label: t("Главная"), href: "/" }, { label: "404" }]}
          eyebrow="404"
          title={t("Страница не найдена")}
          lead={t("Возможно, ссылка устарела или раздел был перемещён. Воспользуйтесь главной страницей или картой сайта.")}
          cta={
            <>
              <Link href="/" className="tb-btn tb-btn--sun">
                {t("На главную")}
                <Icon name="arrow" className="tb-arrow" />
              </Link>
              <Link href="/karta-sajta" className="tb-btn tb-btn--ghost">
                {t("Карта сайта")}
              </Link>
            </>
          }
        />
      </PageRoot>
    </PageShell>
  );
}

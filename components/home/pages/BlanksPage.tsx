"use client";

import { pickText, useLang } from "@/hooks/useLang";
import { tr } from "@/i18n/tr";
import { PAGES_DICT } from "@/i18n/dict/pages";
import { UI_DICT } from "@/i18n/dict/ui";
import useHomePageConfig from "@/hooks/useHomePageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";
import type { HomePageConfig } from "@/types/pageConfig";
import StaticPage from "../page/StaticPage";
import { DocList, HeroFacts, PageHero, PageSection } from "../page/kit";

/** /blanki — sample forms and standard agreements; groups and files from the CMS («Документы и бланки» → «Бланки»). */
export default function BlanksPage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <StaticPage initialConfig={initialConfig} prefix="bl">
      <Blanks initialConfig={initialConfig} />
    </StaticPage>
  );
}

/** «Заявка на получение кредита (PDF · 95.5 KB)» → title + «PDF · 95.5 KB». */
function splitMeta(label: string) {
  const m = label.match(/^(.*?)\s*\(((?:PDF|DOCX?|XLSX?)[^)]*)\)\s*$/i);
  return m ? { title: m[1], meta: m[2] } : { title: label, meta: undefined };
}

function Blanks({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  const lang = useLang();
  const t = (x: string) => tr(lang, x, PAGES_DICT, UI_DICT);
  const L = (x: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(x, lang);
  const { config } = useHomePageConfig(initialConfig);
  const groups = config?.documents?.blanks ?? [];
  const total = groups.reduce((n, g) => n + (g.items?.length ?? 0), 0);

  return (
    <>
      <PageHero
        k={lang}
        crumbs={[{ label: t("Главная"), href: "/" }, { label: t("Образцы бланков и типовых договоров") }]}
        eyebrow={pickText(lang, "Электронные формы", "Elektron shakllar", "Electronic Forms")}
        title={t("Образцы бланков и типовых договоров")}
        lead={pickText(
          lang,
          "Типовые формы заявлений и договоров ЧАБ «Трастбанк» для корпоративных и частных клиентов.",
          "«Trastbank» XAB korporativ va jismoniy shaxs mijozlari uchun ariza va shartnomalarning namunaviy shakllari.",
          "Standard application forms and agreement templates for corporate and private clients of Trastbank."
        )}
        aside={
          <HeroFacts
            k={lang}
            items={[
              { value: String(total), label: pickText(lang, "документов и форм", "hujjat va shakl", "documents and forms") },
              { value: String(groups.length), label: pickText(lang, "разделов", "bo‘lim", "sections") },
            ]}
          />
        }
      />

      {groups.map((group, i) => (
        <PageSection
          key={group.id}
          alt={i % 2 === 1}
          side={i % 2 ? "left" : "right"}
          tight
          eyebrow={pickText(lang, "Документы · PDF", "Hujjatlar · PDF", "Documents · PDF")}
          title={L(group.title)}
        >
          <DocList
            items={(group.items ?? []).map((item) => {
              const { title, meta } = splitMeta(L(item.title));
              return { title, meta, href: item.href };
            })}
          />
        </PageSection>
      ))}
    </>
  );
}

"use client";

import type { ReactNode } from "react";
import type { SiteSection } from "@/components/shell/sectionChips";
import { findSection, sectionTree } from "@/data/legacy/sections";
import { useLang } from "@/hooks/useLang";
import { tr } from "@/i18n/tr";
import { UI_DICT } from "@/i18n/dict/ui";
import type { HomePageConfig } from "@/types/pageConfig";
import PageShell from "../PageShell";
import { CardGrid, PageRoot, PageSection, TileCard } from "./kit";

/** A content page in the main page's design: PageShell (header / footer of «/») + the page root with its prefix. */
export default function StaticPage({
  initialConfig,
  prefix,
  section,
  children,
}: {
  initialConfig?: HomePageConfig | null;
  prefix: string;
  section?: SiteSection;
  children: ReactNode;
}) {
  return (
    <PageShell initialConfig={initialConfig} section={section} fallback>
      <PageRoot prefix={prefix}>{children}</PageRoot>
    </PageShell>
  );
}

/** «Материалы раздела»: the migrated subpages of a section as numbered tiles (data/legacy/index.json). */
export function SectionMaterials({
  sectionId,
  title = "Материалы раздела",
  eyebrow,
  alt = true,
}: {
  sectionId: string;
  title?: string;
  eyebrow?: string;
  alt?: boolean;
}) {
  const lang = useLang();
  const section = findSection(sectionId);
  const nodes = sectionTree(section, lang);
  if (!nodes.length) return null;
  return (
    <PageSection alt={alt} side="left" eyebrow={eyebrow ?? tr(lang, section.title, UI_DICT)} title={tr(lang, title, UI_DICT)}>
      <CardGrid>
        {nodes.map((n, i) => (
          <TileCard
            key={n.key}
            href={n.href}
            index={i}
            title={n.label}
            text={n.children.length ? n.children.slice(0, 3).map((c) => c.label).join(" · ") : undefined}
          />
        ))}
      </CardGrid>
    </PageSection>
  );
}

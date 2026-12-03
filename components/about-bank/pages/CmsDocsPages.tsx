"use client";

import { usePageSection } from "@/components/content/PageSectionData";
import type { PageDoc } from "@/types/pages";
import DocsPage from "./DocsPage";

const pdf = (d: PageDoc) => ({ ...d, meta: `PDF, ${d.meta}` });

/** Устав: the CMS keeps the newest edition first; the page lists them oldest first. */
export function CharterDocs() {
  const { charterDocs } = usePageSection("about");
  return <DocsPage items={[...charterDocs].reverse().map(pdf)} lastMinHeight={100} />;
}

/** Правоустанавливающие документы. */
export function LegalDocs() {
  const { legalDocs } = usePageSection("about");
  return <DocsPage compact items={legalDocs.map(pdf)} />;
}

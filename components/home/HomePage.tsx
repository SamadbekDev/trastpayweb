"use client";

import type { HomePageConfig } from "@/types/pageConfig";
import PageShell from "./PageShell";
import Home from "./Home";

/** Main page «/». */
export default function HomePage({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return <PageShell initialConfig={initialConfig}>{(config) => <Home config={config} />}</PageShell>;
}

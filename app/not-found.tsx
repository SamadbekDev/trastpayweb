import type { Metadata } from "next";
import NotFoundPage from "@/components/home/pages/NotFoundPage";
import { loadHomeConfig } from "@/components/content/legacyRoute";

export const metadata: Metadata = { title: "Страница не найдена" };

export default async function NotFound() {
  const initialConfig = await loadHomeConfig();
  return <NotFoundPage initialConfig={initialConfig} />;
}

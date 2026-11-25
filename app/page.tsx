import SiteShell from "@/components/shell/SiteShell";
import { getHomePageConfig } from "@/api/pageService";
import type { HomePageConfig } from "@/types/pageConfig";

export const dynamic = "force-dynamic";

export default async function Home() {
  let initialConfig: HomePageConfig | null = null;
  try {
    initialConfig = await getHomePageConfig();
  } catch {
    // Graceful fallback: SiteShell will fetch on the client or display the retry state.
  }

  return <SiteShell initialSection="products" initialConfig={initialConfig} />;
}

import { getHomePageConfig } from "@/api/pageService";
import type { HomePageConfig } from "@/types/pageConfig";
import Home02Page from "@/components/home-variants/v2/Home02Page";

export const dynamic = "force-dynamic";

/**
 * Main page «/» — the new home design (deep Trastpay-blue skin with the scroll dolphin, see components/home-variants).
 */
export default async function Home() {
  let initialConfig: HomePageConfig | null = null;
  try {
    initialConfig = await getHomePageConfig();
  } catch {
    // Graceful fallback: the shell fetches on the client or displays the retry state.
  }

  return <Home02Page initialConfig={initialConfig} />;
}

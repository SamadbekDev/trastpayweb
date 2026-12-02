import { getHomePageConfig } from "@/api/pageService";
import type { HomePageConfig } from "@/types/pageConfig";
import HomePage from "@/components/home/HomePage";

export const dynamic = "force-dynamic";

/**
 * Main page «/» — the new home design (deep Trastpay-blue skin with the scroll dolphin, see components/home).
 */
export default async function Home() {
  let initialConfig: HomePageConfig | null = null;
  try {
    initialConfig = await getHomePageConfig();
  } catch {
    // Graceful fallback: the shell fetches on the client or displays the retry state.
  }

  return <HomePage initialConfig={initialConfig} />;
}

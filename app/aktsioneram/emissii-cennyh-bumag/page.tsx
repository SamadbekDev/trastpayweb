import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";
import { loadHomeConfig } from "@/components/content/legacyRoute";

export const dynamic = "force-dynamic";
export const metadata = investorsMetadata("emissii-cennyh-bumag");

export default async function Page() {
  const initialConfig = await loadHomeConfig();
  return <InvestorsPage slug="emissii-cennyh-bumag" initialConfig={initialConfig} />;
}

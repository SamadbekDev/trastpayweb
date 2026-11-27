import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("emissii-cennyh-bumag");

export default function Page() {
  return <InvestorsPage slug="emissii-cennyh-bumag" />;
}

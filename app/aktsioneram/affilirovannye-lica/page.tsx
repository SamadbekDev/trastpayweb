import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("affilirovannye-lica");

export default function Page() {
  return <InvestorsPage slug="affilirovannye-lica" />;
}

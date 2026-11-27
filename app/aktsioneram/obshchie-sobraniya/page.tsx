import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("obshchie-sobraniya");

export default function Page() {
  return <InvestorsPage slug="obshchie-sobraniya" />;
}

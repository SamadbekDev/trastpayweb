import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("struktura-kapitala");

export default function Page() {
  return <InvestorsPage slug="struktura-kapitala" />;
}

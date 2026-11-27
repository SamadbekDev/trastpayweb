import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("sushchestvennye-fakty");

export default function Page() {
  return <InvestorsPage slug="sushchestvennye-fakty" />;
}

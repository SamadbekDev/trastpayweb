import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("vykup-akcij");

export default function Page() {
  return <InvestorsPage slug="vykup-akcij" />;
}

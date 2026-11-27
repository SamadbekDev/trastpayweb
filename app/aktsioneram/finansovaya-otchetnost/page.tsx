import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("finansovaya-otchetnost");

export default function Page() {
  return <InvestorsPage slug="finansovaya-otchetnost" />;
}

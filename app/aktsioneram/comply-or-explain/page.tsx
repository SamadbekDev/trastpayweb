import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("comply-or-explain");

export default function Page() {
  return <InvestorsPage slug="comply-or-explain" />;
}

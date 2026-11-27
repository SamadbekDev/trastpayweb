import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("otchety-emitenta");

export default function Page() {
  return <InvestorsPage slug="otchety-emitenta" />;
}

import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("korporativnye-dokumenty");

export default function Page() {
  return <InvestorsPage slug="korporativnye-dokumenty" />;
}

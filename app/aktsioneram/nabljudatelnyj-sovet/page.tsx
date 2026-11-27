import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("nabljudatelnyj-sovet");

export default function Page() {
  return <InvestorsPage slug="nabljudatelnyj-sovet" />;
}

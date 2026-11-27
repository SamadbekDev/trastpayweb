import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("goryachaya-liniya");

export default function Page() {
  return <InvestorsPage slug="goryachaya-liniya" />;
}

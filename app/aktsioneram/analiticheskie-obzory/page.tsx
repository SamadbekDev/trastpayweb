import { investorsMetadata } from "@/components/investors/meta";
import InvestorsPage from "@/components/investors/InvestorsPage";

export const metadata = investorsMetadata("analiticheskie-obzory");

export default function Page() {
  return <InvestorsPage slug="analiticheskie-obzory" />;
}

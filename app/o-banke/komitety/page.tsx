import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("komitety");

export default function Page() {
  return <AboutBankRoute slug="komitety" />;
}

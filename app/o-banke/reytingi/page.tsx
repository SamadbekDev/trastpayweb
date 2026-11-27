import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("reytingi");

export default function Page() {
  return <AboutBankRoute slug="reytingi" />;
}

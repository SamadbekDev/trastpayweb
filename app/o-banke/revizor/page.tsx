import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("revizor");

export default function Page() {
  return <AboutBankRoute slug="revizor" />;
}

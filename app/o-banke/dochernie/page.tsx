import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("dochernie");

export default function Page() {
  return <AboutBankRoute slug="dochernie" />;
}

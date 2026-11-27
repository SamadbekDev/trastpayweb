import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("vakansii");

export default function Page() {
  return <AboutBankRoute slug="vakansii" />;
}

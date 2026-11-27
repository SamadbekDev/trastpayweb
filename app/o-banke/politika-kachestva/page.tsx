import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("politika-kachestva");

export default function Page() {
  return <AboutBankRoute slug="politika-kachestva" />;
}

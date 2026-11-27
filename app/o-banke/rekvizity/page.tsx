import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("rekvizity");

export default function Page() {
  return <AboutBankRoute slug="rekvizity" />;
}

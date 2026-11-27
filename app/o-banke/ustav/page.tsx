import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("ustav");

export default function Page() {
  return <AboutBankRoute slug="ustav" />;
}

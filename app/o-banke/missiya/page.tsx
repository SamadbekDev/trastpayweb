import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("missiya");

export default function Page() {
  return <AboutBankRoute slug="missiya" />;
}

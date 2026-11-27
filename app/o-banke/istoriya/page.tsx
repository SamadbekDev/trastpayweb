import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("istoriya");

export default function Page() {
  return <AboutBankRoute slug="istoriya" />;
}

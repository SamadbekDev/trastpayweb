import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("filialy");

export default function Page() {
  return <AboutBankRoute slug="filialy" />;
}

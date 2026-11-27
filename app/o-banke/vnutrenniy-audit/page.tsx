import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("vnutrenniy-audit");

export default function Page() {
  return <AboutBankRoute slug="vnutrenniy-audit" />;
}

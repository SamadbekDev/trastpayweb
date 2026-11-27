import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("biznes-plan");

export default function Page() {
  return <AboutBankRoute slug="biznes-plan" />;
}

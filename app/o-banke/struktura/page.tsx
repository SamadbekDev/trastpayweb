import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("struktura");

export default function Page() {
  return <AboutBankRoute slug="struktura" />;
}

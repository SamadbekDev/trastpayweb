import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("kadrovaya-politika");

export default function Page() {
  return <AboutBankRoute slug="kadrovaya-politika" />;
}

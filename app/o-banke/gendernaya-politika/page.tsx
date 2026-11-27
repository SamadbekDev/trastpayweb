import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("gendernaya-politika");

export default function Page() {
  return <AboutBankRoute slug="gendernaya-politika" />;
}

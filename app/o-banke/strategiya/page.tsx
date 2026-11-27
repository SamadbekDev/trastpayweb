import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("strategiya");

export default function Page() {
  return <AboutBankRoute slug="strategiya" />;
}

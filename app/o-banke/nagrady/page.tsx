import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("nagrady");

export default function Page() {
  return <AboutBankRoute slug="nagrady" />;
}

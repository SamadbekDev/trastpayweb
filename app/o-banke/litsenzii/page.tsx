import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("litsenzii");

export default function Page() {
  return <AboutBankRoute slug="litsenzii" />;
}

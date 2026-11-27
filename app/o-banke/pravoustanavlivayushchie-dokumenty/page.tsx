import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";

export const metadata = aboutBankMetadata("pravoustanavlivayushchie-dokumenty");

export default function Page() {
  return <AboutBankRoute slug="pravoustanavlivayushchie-dokumenty" />;
}

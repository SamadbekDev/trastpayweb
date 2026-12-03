import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";
import { loadHomeConfig } from "@/components/content/legacyRoute";

export const dynamic = "force-dynamic";
export const metadata = aboutBankMetadata("gendernaya-politika");

export default async function Page() {
  const initialConfig = await loadHomeConfig();
  return <AboutBankRoute slug="gendernaya-politika" initialConfig={initialConfig} />;
}

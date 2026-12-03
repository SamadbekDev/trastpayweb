import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";
import { loadHomeConfig } from "@/components/content/legacyRoute";

export const dynamic = "force-dynamic";
export const metadata = aboutBankMetadata("kadrovaya-politika");

export default async function Page() {
  const initialConfig = await loadHomeConfig();
  return <AboutBankRoute slug="kadrovaya-politika" initialConfig={initialConfig} />;
}

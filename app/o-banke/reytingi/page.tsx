import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";
import { loadHomeConfig } from "@/components/content/legacyRoute";

export const dynamic = "force-dynamic";
export const metadata = aboutBankMetadata("reytingi");

export default async function Page() {
  const initialConfig = await loadHomeConfig();
  return <AboutBankRoute slug="reytingi" initialConfig={initialConfig} />;
}

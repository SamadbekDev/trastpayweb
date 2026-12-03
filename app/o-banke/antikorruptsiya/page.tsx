import { AboutBankRoute, aboutBankMetadata } from "@/components/about-bank/AboutBankRoute";
import { loadHomeConfig } from "@/components/content/legacyRoute";

export const dynamic = "force-dynamic";
export const metadata = aboutBankMetadata("antikorruptsiya");

export default async function Page() {
  const initialConfig = await loadHomeConfig();
  return <AboutBankRoute slug="antikorruptsiya" initialConfig={initialConfig} />;
}

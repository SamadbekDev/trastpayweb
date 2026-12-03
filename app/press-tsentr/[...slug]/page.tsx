import { legacyRoute } from "@/components/content/legacyRoute";

/** Pages migrated from the old trustbank.uz (see scripts/legacy) in the main page's design. */
const route = legacyRoute("press-tsentr");

export const dynamic = "force-dynamic";
export const generateMetadata = route.generateMetadata;
export default route.Page;
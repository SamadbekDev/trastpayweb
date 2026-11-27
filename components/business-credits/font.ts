import { Inter } from "next/font/google";

/** The Figma frames of the business credit pages are set in Inter (the rest of the site uses SF Pro). */
export const bcFont = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

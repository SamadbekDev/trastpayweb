import { Inter, Open_Sans } from "next/font/google";

/** The Figma frames of the «Акционерам и инвесторам» pages are set in Open Sans (the rest of the site uses SF Pro). */
export const invFont = Open_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** One title in the design («Общие собрания акционеров») is set in Inter. */
export const invTitleFont = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["600"],
  display: "swap",
});

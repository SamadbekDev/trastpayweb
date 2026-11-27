import { Inter, Open_Sans } from "next/font/google";

/** The Figma frames of the «О банке» pages are set in Open Sans (the rest of the site uses SF Pro). */
export const abFont = Open_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** The homepage-style blocks of the overview («Экосистема», «Все про банк и не только», banner) are set in Inter. */
export const abInter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

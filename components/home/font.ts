import { Onest, Unbounded } from "next/font/google";

/** Fonts of the home design: Unbounded for display, Onest for text (CSS variables used by home.css). */
const displayFont = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--hv1-display",
  display: "swap",
});

const sansFont = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--hv1-sans",
  display: "swap",
});

/** Class names that define both font variables. */
export const fontVars = `${displayFont.variable} ${sansFont.variable}`;

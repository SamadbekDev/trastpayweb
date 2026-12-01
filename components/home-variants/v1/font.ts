import { Onest, Unbounded } from "next/font/google";

/** «Trastbank 2.0» concept (Desktop/trastbank-yangi-dizayn.html): Unbounded for display, Onest for text. */
export const v1Display = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--hv1-display",
  display: "swap",
});

export const v1Sans = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--hv1-sans",
  display: "swap",
});

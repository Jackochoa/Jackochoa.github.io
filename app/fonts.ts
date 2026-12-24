import { Familjen_Grotesk, Inter } from "next/font/google";

export const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

/* Headings only. */
export const display = Familjen_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

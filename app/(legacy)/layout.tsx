import type { Metadata } from "next";
import "../globals.css";
import { display, sans } from "../fonts";
import { siteBrandMetadata, siteViewport } from "@/lib/site";

export const viewport = siteViewport;

export const metadata: Metadata = { ...siteBrandMetadata, robots: { index: false, follow: true } };
export default function LegacyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${display.variable}`}>{children}</body></html>;
}

import type { ReactNode } from "react";
import type { Locale } from "@/lib/content";
import { helixBases } from "@/lib/helix";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { TechHelix } from "./tech-helix";

type PageShellProps = {
  locale: Locale;
  currentPath: string;
  /** Project whose palette the whole page takes (see "Palettes" in globals.css). */
  tint?: string;
  /** Tools the helix is built from while each chapter is on screen. */
  stacks?: Record<string, string[]>;
  children: ReactNode;
};

export function PageShell({ locale, currentPath, tint, stacks, children }: PageShellProps) {
  return <>
    <TechHelix bases={helixBases} stacks={stacks} tint={tint} />
    <SiteHeader locale={locale} currentPath={currentPath} />
    <main lang={locale} id="main-content" data-tint={tint}>{children}</main>
    <SiteFooter locale={locale} />
  </>;
}

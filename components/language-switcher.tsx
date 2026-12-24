import Link from "next/link";
import { getEnglishPathFromSpanish, getLocalizedPath, type Locale } from "@/lib/content";

type LanguageSwitcherProps = { locale: Locale; currentPath: string };

/* Round flags from circle-flags (MIT). Ecuador for the Spanish I speak. */
const flags: Record<Locale, React.ReactNode> = {
  es: <><path fill="#d80027" d="m0 384l254.7-32.7L512 383.9V512H0z" /><path fill="#0052b4" d="m0 256l255-27l257 27v128H0z" /><path fill="#ffda44" d="M0 0h512v256H0z" /><circle cx="256" cy="256" r="89" fill="#ffda44" /><path fill="#338af3" d="M256 311.6c-30.7 0-55.7-25-55.7-55.6v-33.4a55.7 55.7 0 0 1 111.4 0V256c0 30.6-25 55.6-55.7 55.6" /><path fill="#333" d="M345 122.4h-66.7a22.3 22.3 0 0 0-44.6 0H167a23 23 0 0 0 23 22.3h-.8c0 12.3 10 22.3 22.3 22.3c0 12.3 10 22.2 22.2 22.2h44.6c12.3 0 22.2-10 22.2-22.2c12.3 0 22.3-10 22.3-22.3h-.8a23 23 0 0 0 23-22.3" /></>,
  en: <><path fill="#eee" d="M256 0h256v64l-32 32l32 32v64l-32 32l32 32v64l-32 32l32 32v64l-256 32L0 448v-64l32-32l-32-32v-64z" /><path fill="#d80027" d="M224 64h288v64H224Zm0 128h288v64H256ZM0 320h512v64H0Zm0 128h512v64H0Z" /><path fill="#0052b4" d="M0 0h256v256H0Z" /><path fill="#eee" d="m187 243l57-41h-70l57 41l-22-67zm-81 0l57-41H93l57 41l-22-67zm-81 0l57-41H12l57 41l-22-67zm162-81l57-41h-70l57 41l-22-67zm-81 0l57-41H93l57 41l-22-67zm-81 0l57-41H12l57 41l-22-67Zm162-82l57-41h-70l57 41l-22-67Zm-81 0l57-41H93l57 41l-22-67zm-81 0l57-41H12l57 41l-22-67Z" /></>,
};

export function LanguageSwitcher({ locale, currentPath }: LanguageSwitcherProps) {
  const languages: { code: Locale; name: string; href: string }[] = [
    { code: "es", name: "Español", href: getLocalizedPath("es", currentPath) },
    { code: "en", name: "English", href: locale === "en" ? getLocalizedPath("en", currentPath) : getEnglishPathFromSpanish(currentPath) },
  ];
  return (
    <div className="language-switcher">
      {languages.map(({ code, name, href }) => (
        <Link key={code} href={href} hrefLang={code} lang={code} aria-label={name} title={name} aria-current={code === locale ? "true" : undefined}>
          <svg viewBox="0 0 512 512" aria-hidden="true">{flags[code]}</svg>
        </Link>
      ))}
    </div>
  );
}

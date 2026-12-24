import Link from "next/link";
import { getCopy, getLocalizedPath, type Locale } from "@/lib/content";
import { site } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  return (
    <footer className="site-footer">
      <div className="shell site-footer__grid">
        <div>
          <div className="footer-signature"><span>JO</span><i aria-hidden="true" /></div>
          <p className="footer-note">{locale === "es" ? "Guayaquil, Ecuador. Trabajo en remoto." : "Guayaquil, Ecuador. Working remotely."}</p>
        </div>
        <div className="footer-links">
          <Link href={getLocalizedPath(locale, "/work/")}>{copy.nav.work}</Link>
          <Link href={getLocalizedPath(locale, "/about/")}>{copy.nav.about}</Link>
          <Link href={getLocalizedPath(locale, "/contact/")} data-umami-event="contact_open">{copy.nav.contact}</Link>
          <Link href={getLocalizedPath(locale, "/privacy/")}>{locale === "es" ? "Privacidad" : "Privacy"}</Link>
          <a href={`mailto:${site.email}`} data-umami-event="email_click">{site.email}</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" data-umami-event="linkedin_click">LinkedIn</a>
          <a href={site.github} target="_blank" rel="noreferrer" data-umami-event="github_click">GitHub</a>
        </div>
        <div className="footer-meta"><span>© {new Date().getFullYear()} {site.name}</span></div>
      </div>
    </footer>
  );
}

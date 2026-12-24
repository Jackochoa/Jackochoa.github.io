import { getCopy, getLocalizedPath, type Locale } from "@/lib/content";
import { PageShell } from "./page-shell";

export function AboutPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).about;
  return <PageShell locale={locale} currentPath={getLocalizedPath(locale, "/about/")}>
    <section className="page-hero"><div className="shell"><h1>{copy.title}</h1><p className="page-hero__intro">{copy.intro}</p></div></section>
    <section className="section"><div className="shell about-band"><p className="about-band__body">{copy.body}</p><div className="principles">{copy.principles.map(([title, body]) => <article className="principle" key={title}><h2>{title}</h2><p>{body}</p></article>)}</div></div></section>
  </PageShell>;
}

export function ProcessPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).process;
  return <PageShell locale={locale} currentPath={getLocalizedPath(locale, "/process/")}>
    <section className="page-hero"><div className="shell"><h1>{copy.title}</h1><p className="page-hero__intro">{copy.intro}</p></div></section>
    <section className="section"><div className="shell"><ol className="phase-list">{copy.phases.map(([title, body, artifactTitle, artifactBody]) => <li className="phase" key={title}><h2>{title}</h2><p>{body}</p><div className="phase__artifact"><span className="phase__artifact-label">{copy.artifactLabel}</span><strong>{artifactTitle}</strong><p>{artifactBody}</p></div></li>)}</ol></div></section>
  </PageShell>;
}

export function PrivacyPage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale).privacy;
  return <PageShell locale={locale} currentPath={getLocalizedPath(locale, "/privacy/")}>
    <section className="page-hero"><div className="shell"><h1>{copy.title}</h1><p className="page-hero__intro">{copy.intro}</p></div></section>
    <section className="section"><div className="shell"><ul className="prose-list">{copy.points.map((point) => <li key={point}>{point}</li>)}</ul><p className="page-hero__intro">{copy.updated}</p></div></section>
  </PageShell>;
}

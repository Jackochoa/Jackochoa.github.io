import Link from "next/link";
import { getLocalizedPath, getProject, getProjects, type Locale, type ProjectCase } from "@/lib/content";
import { ContactCta } from "./contact-cta";
import { PageShell } from "./page-shell";
import { ProjectFrame } from "./project-frame";

export function CasePage({ locale, slug }: { locale: Locale; slug: string }) {
  const project = getProject(locale, slug);
  if (!project) return null;
  const projects = getProjects(locale);
  const next = projects[(projects.findIndex((item) => item.slug === slug) + 1) % projects.length];
  const labels = locale === "es" ? {
    live: "Visitar el sitio", scope: "Alcance", status: "Estado", type: "Tipo de proyecto", role: "Rol", stack: "Stack", services: "Servicios", architecture: "Arquitectura", privacy: "Privacidad", problem: "El problema", decisions: "Decisiones", evidence: "Evidencia", learning: "Lo que aprendí", media: "Capturas", next: "Siguiente caso", all: "Todos", talk: "¿Tienes un problema parecido?", contact: "Hablemos",
  } : {
    live: "Visit the site", scope: "Scope", status: "Status", type: "Project type", role: "Role", stack: "Stack", services: "Services", architecture: "Architecture", privacy: "Privacy", problem: "The problem", decisions: "Decisions", evidence: "Evidence", learning: "What I learned", media: "Screenshots", next: "Next case", all: "All work", talk: "Working on something similar?", contact: "Start a conversation",
  };

  return <PageShell locale={locale} currentPath={getLocalizedPath(locale, `/work/${slug}/`)} tint={slug} stacks={{ [slug]: project.stack }}>
    <article>
      <header className="case-hero"><div className="shell"><div className="case-hero__grid"><div><h1>{project.title}</h1><p className="case-hero__summary">{project.summary}</p>{project.liveUrl ? <a className="button button--ghost case-hero__live" href={project.liveUrl} target="_blank" rel="noreferrer" data-umami-event="live_site">{labels.live}</a> : null}</div><div className="case-cover"><ProjectFrame project={project} eager /></div></div>
        <dl className="case-meta"><Meta label={labels.status} value={project.status} /><Meta label={labels.type} value={project.projectType} /><Meta label={labels.role} value={project.role} /><Meta label={labels.scope} value={project.scope} /><Meta label={labels.stack} value={project.stack.join(" · ")} /></dl>
      </div></header>
      <section className="section"><div className="shell case-content"><aside className="case-content__aside"><strong>{project.outcome}</strong></aside><div>
        <CaseSection title={labels.problem} body={project.problem} />
        <CaseList title={labels.decisions} items={project.decisions} />
        <CaseList title={labels.evidence} items={project.evidence} />
        <CaseList title={labels.services} items={project.services} />
        <CaseSection title={labels.architecture} body={project.architectureSummary} />
        <MediaGallery project={project} title={labels.media} />
        <CaseSection title={labels.privacy} body={project.privacyNotes} />
        <CaseList title={labels.learning} items={project.lessons} />
        <div className="contact-panel" style={{ marginTop: "4rem" }}><h2>{labels.talk}</h2><ContactCta locale={locale} label={labels.contact} /></div>
        <div className="next-case" style={{ marginTop: "4rem" }}><div><span className="next-case__label">{labels.next}</span><br /><Link className="next-case__link" href={getLocalizedPath(locale, `/work/${next.slug}/`)}>{next.title}</Link></div><Link className="text-link" href={getLocalizedPath(locale, "/work/")}>{labels.all}</Link></div>
      </div></div></section>
    </article>
  </PageShell>;
}

function Meta({ label, value }: { label: string; value: string }) { return <div><dt>{label}</dt><dd>{value}</dd></div>; }
function CaseSection({ title, body }: { title: string; body: string }) { return <section className="case-content__section"><h2>{title}</h2><p>{body}</p></section>; }
function CaseList({ title, items }: { title: string; items: string[] }) { return <section className="case-content__section"><h2>{title}</h2><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></section>; }
function MediaGallery({ project, title }: { project: ProjectCase; title: string }) { return <section className="case-content__section"><h2>{title}</h2><div className={`case-media${project.media.length === 1 ? " case-media--single" : ""}`}>{project.media.map((media) => <figure key={media.path}><CaseImage media={media} /><figcaption>{media.caption}</figcaption></figure>)}</div></section>; }

/* images.unoptimized is on for static export, so next/image would only wrap a
 * plain <img> here. The declared aspect ratio reserves the space instead, which
 * is what next/image's width/height would have bought us. */
function CaseImage({ media }: { media: ProjectCase["media"][number] }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={media.path} alt={media.alt} style={{ aspectRatio: media.aspectRatio }} loading="lazy" decoding="async" />;
}

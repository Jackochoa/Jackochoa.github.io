import Link from "next/link";
import { getCopy, getLocalizedPath, getProjects, isPhoneCapture, stackGroups, type Locale, type ProjectCase, type StackEntry } from "@/lib/content";
import { contactFallbacks } from "@/lib/contact";
import { iconPath } from "@/lib/icons";
import { ChapterStage, type StageStep } from "./chapter-stage";
import { ContactCta } from "./contact-cta";
import { PageShell } from "./page-shell";

const stageCopy = {
  es: { label: "Proyectos, habilidades y proceso", work: "Proyectos", skills: "Habilidades", process: "Proceso", open: "Ver el caso", skillsMore: "Datos, entrega e infraestructura", declared: "* Lo uso, pero no aparece en estos cuatro proyectos.", processLink: "El proceso en detalle" },
  en: { label: "Work, skills, and process", work: "Work", skills: "Skills", process: "Process", open: "Read the case", skillsMore: "Data, delivery, and infrastructure", declared: "* I use it, but it is not part of these four projects.", processLink: "The process in detail" },
};

export function HomePage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const t = copy.home;
  const s = stageCopy[locale];
  const projects = getProjects(locale);
  // Two skill panels: a single one does not fit a phone screen.
  const skillSplit = 4;

  const steps: StageStep[] = [
    ...projects.map(() => ({ chapter: s.work, tint: "work" })),
    { chapter: s.skills, tint: "skills" },
    { chapter: s.skills, tint: "skills" },
    { chapter: s.process, tint: "process" },
  ];

  return (
    <PageShell locale={locale} currentPath={locale === "es" ? "/" : "/en/"}>
      <section className="hero">
        <div className="shell hero__grid">
          <div className="hero__copy reveal">
            <h1>{t.title}</h1>
            <p className="hero__intro">{t.intro}</p>
            <div className="hero__actions">
              <ContactCta locale={locale} label={t.primary} />
              <a className="button button--ghost" href="#stage">{t.secondary}</a>
            </div>
            <p className="hero__role">{t.role}</p>
          </div>
          <figure className="hero__portrait reveal reveal--delay">
            {/* eslint-disable-next-line @next/next/no-img-element -- images.unoptimized is on for static export. */}
            <img src="/images/portrait.webp" alt={copy.about.portrait} width={1000} height={1000} fetchPriority="high" />
            <figcaption>
              {copy.about.intro}
              <Link className="text-link" href={getLocalizedPath(locale, "/about/")}>{t.aboutLink}</Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <div id="stage">
        <ChapterStage steps={steps} label={s.label}>
          {projects.map((project, i) => <ProjectPanel key={project.slug} project={project} locale={locale} eager={i === 0} open={s.open} />)}
          <SkillsPanel title={t.stackTitle} locale={locale} groups={stackGroups.slice(0, skillSplit)} />
          <SkillsPanel title={s.skillsMore} locale={locale} groups={stackGroups.slice(skillSplit)} note={s.declared} />
          <div className="stage-process">
            <h2>{t.processTitle}</h2>
            <p className="stage-process__intro">{t.processIntro}</p>
            <ol>
              {copy.process.phases.map(([title, body, artifact]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <p className="stage-process__artifact"><span>{copy.process.artifactLabel}</span> {artifact}</p>
                </li>
              ))}
            </ol>
            <Link className="text-link" href={getLocalizedPath(locale, "/process/")}>{s.processLink}</Link>
          </div>
        </ChapterStage>
      </div>

      <section className="section">
        <div className="shell">
          <div className="contact-panel">
            <h2>{t.contact[0]}</h2>
            <p>{t.contact[1]}</p>
            <div className="hero__actions">
              <ContactCta locale={locale} label={t.primary} />
              <a className="button button--ghost contact-panel__whatsapp" href={contactFallbacks.whatsappUrl}>WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function ProjectPanel({ project, locale, eager, open }: { project: ProjectCase; locale: Locale; eager: boolean; open: string }) {
  const href = getLocalizedPath(locale, `/work/${project.slug}/`);
  const cover = project.media[0];
  return (
    <article className="stage-project">
      <figure className={`stage-project__media${isPhoneCapture(cover) ? " stage-project__media--phone" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- images.unoptimized is on for static export. */}
        <img src={cover.path} alt={cover.alt} style={{ aspectRatio: cover.aspectRatio }} loading={eager ? "eager" : "lazy"} decoding="async" />
      </figure>
      <div className="stage-project__body">
        <p className="stage-project__meta">{project.eyebrow}. {project.status}.</p>
        <h2><Link href={href} data-umami-event="case_open">{project.title}</Link></h2>
        <p className="stage-project__summary">{project.summary}</p>
        <ul className="stage-project__proof">{project.proof.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="stage-project__stack">{project.stack.slice(0, 6).join(", ")}</p>
        <Link className="text-link" href={href} aria-label={`${open}: ${project.title}`}>{open}</Link>
      </div>
    </article>
  );
}

function SkillsPanel({ title, locale, groups, note }: { title: string; locale: Locale; groups: typeof stackGroups; note?: string }) {
  return (
    <div className="stage-skills">
      <h2>{title}</h2>
      <dl>
        {groups.map((group) => (
          <div className="stage-skills__group" key={group.label.en}>
            <dt>{group.label[locale]}</dt>
            <dd>{group.items.map((item) => <StackIcon key={item.name} item={item} />)}</dd>
          </div>
        ))}
      </dl>
      {note ? <p className="stage-skills__note">{note}</p> : null}
    </div>
  );
}

function StackIcon({ item }: { item: StackEntry }) {
  const hasIcon = Boolean(iconPath(item.icon));
  return (
    <span className="stack-item">
      {hasIcon ? <svg viewBox="0 0 24 24" aria-hidden="true"><use href={`/icons.svg#${item.icon}`} /></svg> : null}
      {item.asset ? <svg viewBox="0 0 20 20" aria-hidden="true"><image href={item.asset} x="0" y="0" width="20" height="20" preserveAspectRatio="xMidYMid meet" /></svg> : null}
      {item.name}{item.declared ? "*" : null}
    </span>
  );
}

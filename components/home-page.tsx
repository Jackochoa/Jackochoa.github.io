import Link from "next/link";
import { getCopy, getLocalizedPath, getProjects, stackGroups, type Locale, type ProjectCase, type StackEntry } from "@/lib/content";
import { contactFallbacks } from "@/lib/contact";
import { ChapterStage, type StageStep } from "./chapter-stage";
import { ContactCta } from "./contact-cta";
import { PageShell } from "./page-shell";
import { ProjectFrame } from "./project-frame";

const stageCopy = {
  es: { label: "Proyectos, habilidades y proceso", work: "Proyectos", skills: "Habilidades", process: "Proceso", open: "Ver el caso", all: "Todos los proyectos", skillsData: "Servicios y datos", skillsOps: "Entrega, servidores e IA", declared: "* Lo uso, pero no aparece en estos proyectos.", processLink: "El proceso en detalle" },
  en: { label: "Work, skills, and process", work: "Work", skills: "Skills", process: "Process", open: "Read the case", all: "All projects", skillsData: "Services and data", skillsOps: "Delivery, servers, and AI", declared: "* I use it, but it is not part of these projects.", processLink: "The process in detail" },
};

const heroPile = [
  { slug: "kimiento", image: "kimiento-school-today" },
  { slug: "microbiota-reports", image: "microbiota-summary" },
  { slug: "catering-erp", image: "catering-erp-kitchen" },
  { slug: "server-watch", image: "server-watch-alert" },
];

/* Links each audience named in the title to its case, in that product's colour. */
function HeroTitle({ title, audiences, locale }: { title: string; audiences: Record<string, string>; locale: Locale }) {
  return title.split(new RegExp(`(${Object.keys(audiences).join("|")})`)).map((part) => audiences[part]
    ? <Link key={part} className={`hero__audience audience--${audiences[part]}`} href={getLocalizedPath(locale, `/work/${audiences[part]}/`)}>{part}</Link>
    : part);
}

export function HomePage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const t = copy.home;
  const s = stageCopy[locale];
  // The list is ordered by relevance; the rest live on the work page.
  const projects = getProjects(locale).slice(0, 5);
  // Several skill panels: a single one does not fit a phone screen.
  const skillPanels = [stackGroups.slice(0, 3), stackGroups.slice(3, 5), stackGroups.slice(5)];

  const steps: StageStep[] = [
    ...projects.map(({ slug, title }) => ({ chapter: s.work, tint: slug, label: title })),
    ...skillPanels.map((_, i) => ({ chapter: s.skills, tint: `skills-${i + 1}`, label: s.skills })),
    { chapter: s.process, tint: "process", label: s.process },
  ];
  const stacks = Object.fromEntries([
    ...projects.map(({ slug, stack }) => [slug, stack]),
    ...skillPanels.map((groups, i) => [`skills-${i + 1}`, groups.flatMap((group) => group.items.map((item) => item.name))]),
  ]);

  return (
    <PageShell locale={locale} currentPath={locale === "es" ? "/" : "/en/"} stacks={stacks}>
      <section className="hero">
        <div className="shell hero__grid">
          <div className="reveal">
            <h1><HeroTitle title={t.title} audiences={t.audiences} locale={locale} /></h1>
            <p className="hero__intro">{t.intro} <Link className="text-link" href={getLocalizedPath(locale, "/about/")}>{t.aboutLink}</Link></p>
            <div className="hero__actions">
              <ContactCta locale={locale} label={t.primary} />
              <a className="button button--ghost" href="#stage">{t.secondary}</a>
            </div>
          </div>
          {/* Same destinations as the links in the title, so assistive tech and the keyboard skip them. */}
          <div className="hero__pile reveal reveal--delay" aria-hidden="true">
            {heroPile.map(({ slug, image }) => (
              <Link key={slug} className={`hero__tile audience--${slug}`} href={getLocalizedPath(locale, `/work/${slug}/`)} tabIndex={-1}>
                {/* eslint-disable-next-line @next/next/no-img-element -- images.unoptimized is on for static export. */}
                <img src={`/images/${image}.webp`} alt="" decoding="async" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div id="stage">
        <ChapterStage steps={steps} label={s.label}>
          {projects.map((project, i) => <ProjectPanel key={project.slug} project={project} locale={locale} eager={i === 0} open={s.open} all={s.all} />)}
          {skillPanels.map((groups, i) => <SkillsPanel key={groups[0].label.en} title={[t.stackTitle, s.skillsData, s.skillsOps][i]} locale={locale} groups={groups} note={i === 2 ? s.declared : undefined} />)}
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

function ProjectPanel({ project, locale, eager, open, all }: { project: ProjectCase; locale: Locale; eager: boolean; open: string; all: string }) {
  const href = getLocalizedPath(locale, `/work/${project.slug}/`);
  return (
    <article className="stage-project">
      <div className="stage-project__media"><ProjectFrame project={project} eager={eager} /></div>
      <div className="stage-project__body">
        <p className="stage-project__meta">{project.eyebrow}. {project.status}.</p>
        <h2><Link href={href} data-umami-event="case_open">{project.title}</Link></h2>
        <p className="stage-project__summary">{project.summary}</p>
        <ul className="stage-project__proof">{project.proof.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="stage-project__stack">{project.stack.slice(0, 6).join(", ")}</p>
        <div className="stage-project__links">
          <Link className="text-link" href={href} aria-label={`${open}: ${project.title}`}>{open}</Link>
          <Link className="text-link text-link--quiet" href={getLocalizedPath(locale, "/work/")}>{all}</Link>
        </div>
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
  return (
    <span className="stack-item">
      <svg viewBox="0 0 24 24" aria-hidden="true"><use href={`/icons.svg#${item.icon}`} /></svg>
      {item.name}{item.declared ? "*" : null}
    </span>
  );
}

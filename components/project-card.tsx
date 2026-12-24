import Link from "next/link";
import { getLocalizedPath, type Locale, type ProjectCase } from "@/lib/content";
import { ProjectFrame } from "./project-frame";

/* The card leads with the product itself. The capture repeats what the heading
 * and summary say, so it is hidden from assistive tech. */
export function ProjectCard({ project, locale }: { project: ProjectCase; locale: Locale }) {
  return (
    <article className="project-card">
      <div className="project-card__visual"><ProjectFrame project={project} decorative /></div>
      <div className="project-card__body">
        <div className="project-card__meta"><span>{project.eyebrow}</span><span>{project.year}</span></div>
        <h2><Link href={getLocalizedPath(locale, `/work/${project.slug}/`)} data-umami-event="case_open">{project.title}</Link></h2>
        <p>{project.summary}</p>
        <p className="project-card__stack">{project.stack.slice(0, 5).join(", ")}</p>
      </div>
    </article>
  );
}

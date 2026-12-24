import Link from "next/link";
import { getLocalizedPath, isPhoneCapture, type Locale, type ProjectCase } from "@/lib/content";

/* The card leads with the product itself. The capture repeats what the heading
 * and summary say, so it is hidden from assistive tech. */
export function ProjectCard({ project, locale }: { project: ProjectCase; locale: Locale }) {
  return (
    <article className="project-card">
      <div className="project-card__visual" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- images.unoptimized is on for static export; next/image would only add a wrapper. */}
        <img className={`project-card__cover${isPhoneCapture(project.media[0]) ? " project-card__cover--phone" : ""}`} src={project.media[0].path} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="project-card__body">
        <div className="project-card__meta"><span>{project.eyebrow}</span><span>{project.year}</span></div>
        <h2><Link href={getLocalizedPath(locale, `/work/${project.slug}/`)} data-umami-event="case_open">{project.title}</Link></h2>
        <p>{project.summary}</p>
        <p className="project-card__stack">{project.stack.slice(0, 5).join(", ")}</p>
      </div>
    </article>
  );
}

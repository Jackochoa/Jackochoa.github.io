import type { ProjectCase } from "@/lib/content";

/* How each project shows itself. The composition follows what the thing is:
 * one platform for many schools is a fan of schools, a daemon is a terminal, a phone app is a phone. The CSS
 * for each frame lives under "Project frames" in globals.css. */
const LAYERS: Record<ProjectCase["frame"], number> = { fan: 4, device: 2, windows: 2, bleed: 1, terminal: 1, phone: 1, figure: 1, plate: 1 };

export function ProjectFrame({ project, eager = false, decorative = false }: { project: ProjectCase; eager?: boolean; decorative?: boolean }) {
  return (
    <div className={`frame frame--${project.frame} frame--${project.slug}`} aria-hidden={decorative || undefined}>
      {project.media.slice(0, LAYERS[project.frame]).map((media) => (
        // eslint-disable-next-line @next/next/no-img-element -- images.unoptimized is on for static export.
        <img key={media.path} src={media.path} alt={decorative ? "" : media.alt} style={{ aspectRatio: media.aspectRatio }} loading={eager ? "eager" : "lazy"} decoding="async" />
      ))}
    </div>
  );
}

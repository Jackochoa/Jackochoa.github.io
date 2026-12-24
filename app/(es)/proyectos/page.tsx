import type { Metadata } from "next";
import { WorkPage } from "@/components/work-page";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  locale: "es",
  title: "Proyectos seleccionados",
  description: "Proyectos de Jackson Ochoa en operaciones, educación, infraestructura y ciencia: problema, decisiones y stack.",
  englishPath: "/en/work/",
  spanishPath: "/proyectos/",
});

export default function Page() { return <WorkPage locale="es" />; }

import type { Metadata } from "next";
import { WorkPage } from "@/components/work-page";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  title: "Selected work",
  description: "Jackson Ochoa’s projects in operations, education, infrastructure, and science: problem, decisions, and stack.",
  englishPath: "/en/work/",
  spanishPath: "/proyectos/",
});

export default function Page() { return <WorkPage locale="en" />; }

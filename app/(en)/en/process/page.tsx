import type { Metadata } from "next";
import { ProcessPage } from "@/components/info-page";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  title: "Process",
  description: "The five phases Jackson Ochoa works in and what each one delivers.",
  englishPath: "/en/process/",
  spanishPath: "/proceso/",
});

export default function Page() { return <ProcessPage locale="en" />; }

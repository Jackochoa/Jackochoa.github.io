import type { Metadata } from "next";
import { ProcessPage } from "@/components/info-page";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  locale: "es",
  title: "Proceso",
  description: "Las cinco fases con las que trabaja Jackson Ochoa y qué entrega en cada una.",
  englishPath: "/en/process/",
  spanishPath: "/proceso/",
});

export default function Page() { return <ProcessPage locale="es" />; }

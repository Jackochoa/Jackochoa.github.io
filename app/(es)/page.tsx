import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  locale: "es",
  title: "Software a medida desde Guayaquil",
  description: "Jackson Ochoa diseña y construye productos web útiles para ideas y operaciones complejas.",
  englishPath: "/en/",
  spanishPath: "/",
});

export default function Page() { return <HomePage locale="es" />; }

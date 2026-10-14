import { ogCard } from "@/components/og-card";

export const dynamic = "force-static";

export function GET() {
  return ogCard({ kicker: "Productos web de punta a punta", title: "Productos web con criterio para ideas y operaciones complejas." });
}

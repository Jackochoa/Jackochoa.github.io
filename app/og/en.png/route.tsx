import { ogCard } from "@/components/og-card";

export const dynamic = "force-static";

export function GET() {
  return ogCard({ kicker: "End-to-end web products", title: "Web products with clarity for complex ideas and operations." });
}

"use client";

import { useChapterLabel } from "@/lib/use-chapter";

/* The line next to the name: what I do, or what is on screen right now. */
export function HeaderNow({ idle }: { idle: string }) {
  const label = useChapterLabel() ?? idle;
  return <span key={label} className="wordmark__tagline">{label}</span>;
}

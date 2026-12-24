import { useSyncExternalStore } from "react";

/* The home stage publishes the step on screen on <html data-chapter
 * data-chapter-label>. This reads it from components outside the stage. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-chapter"] });
  return () => observer.disconnect();
}

export const useChapter = () => useSyncExternalStore(subscribe, () => document.documentElement.dataset.chapter, () => undefined);
export const useChapterLabel = () => useSyncExternalStore(subscribe, () => document.documentElement.dataset.chapterLabel, () => undefined);

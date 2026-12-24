"use client";

import { Children, type ReactNode, useEffect, useRef, useState } from "react";

export type StageStep = { chapter: string; tint: string; label: string };

/* A tall section with a sticky stage inside: native scroll advances the steps
 * and the content changes in place, while the background helix keeps turning.
 * Scroll is never intercepted — speed, trackpad and touch stay the browser's
 * own. The chapter nav jumps to a step, which is also the keyboard path in;
 * inactive panels are `inert` so focus never lands on hidden content.
 *
 * The active chapter's tint is published on <html data-chapter> so the helix
 * (rendered elsewhere) can take its colour without sharing React state. */
export function ChapterStage({ steps, label, children }: { steps: StageStep[]; label: string; children: ReactNode }) {
  const panels = Children.toArray(children);
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const chapters = steps.reduce<{ name: string; first: number; count: number }[]>((list, step, i) => {
    const current = list[list.length - 1];
    if (current?.name === step.chapter) current.count += 1;
    else list.push({ name: step.chapter, first: i, count: 1 });
    return list;
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const root = document.documentElement;
    let raf = 0;
    let headerHeight = 64;

    const measure = () => {
      headerHeight = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 64;
      root.style.setProperty("--header-h", `${headerHeight}px`);
      update();
    };

    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const range = section.offsetHeight - window.innerHeight;
      const progress = range > 0 ? -rect.top / range : 0;
      const index = Math.min(steps.length - 1, Math.max(0, Math.floor(progress * steps.length)));
      setActive(index);
      // Colour only while the stage is pinned; everywhere else stays neutral.
      const step = rect.top <= headerHeight + 1 && rect.bottom >= window.innerHeight ? steps[index] : undefined;
      if (root.dataset.chapter === step?.tint) return;
      // The label goes first: listeners wake up on data-chapter.
      if (step) { root.dataset.chapterLabel = step.label; root.dataset.chapter = step.tint; }
      else { delete root.dataset.chapterLabel; delete root.dataset.chapter; }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      delete root.dataset.chapterLabel;
      delete root.dataset.chapter;
    };
  }, [steps]);

  const jump = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const range = section.offsetHeight - window.innerHeight;
    // Land in the middle of the step's band so rounding never shows its neighbour.
    window.scrollTo({ top: section.offsetTop + ((index + 0.5) / steps.length) * range });
  };

  const current = steps[active];

  return (
    <section ref={sectionRef} className="stage" style={{ "--steps": steps.length } as React.CSSProperties} aria-label={label}>
      <div className="stage__pin">
        <div className="shell stage__frame">
          <nav className="stage__nav" aria-label={label}>
            {chapters.map((chapter) => {
              const isCurrent = chapter.name === current.chapter;
              return (
                <button
                  key={chapter.name}
                  type="button"
                  className={`stage__chapter${isCurrent ? " is-current" : ""}`}
                  aria-current={isCurrent ? "step" : undefined}
                  onClick={() => jump(chapter.first)}
                >
                  {chapter.name}
                  <span className="stage__ticks" aria-hidden="true">
                    {Array.from({ length: chapter.count }, (_, k) => (
                      <i key={k} className={chapter.first + k <= active ? "is-done" : undefined} />
                    ))}
                  </span>
                </button>
              );
            })}
          </nav>
          <div className="stage__panels">
            {panels.map((panel, i) => (
              <div key={i} className={`stage__panel${i === active ? " is-active" : ""}`} inert={i !== active} aria-hidden={i !== active}>
                {panel}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

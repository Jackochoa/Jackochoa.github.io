"use client";

import { Children, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/content";

/* Horizontal project carousel — native scroll-snap for touch/keyboard, with
 * arrow buttons and dots wired to the same scroll position. Cards arrive as
 * server-rendered children, so project content never enters the client bundle. */
export function ProjectCarousel({ locale, titles, children }: { locale: Locale; titles: string[]; children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const step = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const first = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    return first ? first.offsetWidth + gap : track.clientWidth;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => setActive(Math.round(track.scrollLeft / step()));
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [step]);

  const go = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(index, titles.length - 1));
    track.scrollTo({ left: clamped * step(), behavior: "smooth" });
  };

  const t = locale === "es"
    ? { prev: "Proyecto anterior", next: "Proyecto siguiente", dot: (n: string) => `Ir a ${n}` }
    : { prev: "Previous project", next: "Next project", dot: (n: string) => `Go to ${n}` };

  return (
    <div className="carousel">
      <div className="carousel__track" ref={trackRef}>
        {Children.map(children, (card) => <div className="carousel__item">{card}</div>)}
      </div>
      <div className="carousel__controls">
        <div className="carousel__arrows">
          <button type="button" className="carousel__arrow" aria-label={t.prev} onClick={() => go(active - 1)} disabled={active === 0}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" className="carousel__arrow" aria-label={t.next} onClick={() => go(active + 1)} disabled={active === titles.length - 1}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="carousel__dots" role="group" aria-label={locale === "es" ? "Seleccionar proyecto" : "Select project"}>
          {titles.map((title, i) => (
            <button
              key={title}
              type="button"
              className={`carousel__dot${i === active ? " is-active" : ""}`}
              aria-label={t.dot(title)}
              aria-current={i === active}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

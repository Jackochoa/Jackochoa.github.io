"use client";

import { Fragment, memo, useEffect, useRef, useSyncExternalStore } from "react";
import type { HelixBase } from "@/lib/helix";
import { useChapter } from "@/lib/use-chapter";

/* Constant background: a double helix drawn as projected 3D math (cos/sin per
 * base, depth driving scale and opacity). It idles slowly, and scrolling turns
 * it and moves it along the page.
 *
 * It is the stack of whatever is on screen: when a project takes over, the
 * bases mutate into the tools that project uses. Only the icons change; the
 * strand keeps its position and never restarts.
 * Static render (one frame) under prefers-reduced-motion. */

const TWIST_PER_RUNG = (34.3 * Math.PI) / 180; // real B-DNA twist
const SPIN_SPEED = 0.00012; // rad/ms, idle rotation — scroll is the main driver
const SCROLL_TURNS = 3; // full turns across the whole page
const SCROLL_KICK = 0.0035; // extra rad per px of scroll velocity, decays with the easing
const IDLE_FRAME_MS = 33; // the idle turn is too slow to need more than 30fps, whatever the display
const SCROLL_EASING_MS = 160; // inertia: how long the helix takes to catch up
const VERTICAL_SPACING = 54;
const HELIX_ICON_SCALE = 0.84; // keep the 24-unit brand path inside the r=17 badge
const BADGE_RADIUS = 21; // r=17 badge at its largest z-scale, plus stroke
const MIN_GUTTER = 96; // narrower than this and there is no room beside the text
const EDGE_RADIUS = 42; // sliver that runs along the margin when there is no gutter

// Fixed, so changing the bases never moves the strand.
const RUNGS = Array.from({ length: 120 }, (_, i) => i);

// The value never changes after hydration, so there is nothing to subscribe to.
const subscribeNever = () => () => {};

type TechHelixProps = { bases: HelixBase[]; stacks?: Record<string, string[]>; tint?: string };

export function TechHelix({ bases, stacks, tint }: TechHelixProps) {
  const chapter = useChapter();
  const stack = stacks?.[tint ?? chapter ?? ""];
  const matching = stack ? bases.filter((base) => stack.includes(base.name)) : bases;
  const strand = matching.length ? matching : bases;
  /* Every base pair is positioned from `useEffect`, so a server-rendered helix
   * is just a pile of icons in the corner until hydration — and ~230 KB of
   * inline SVG in every page's HTML. Render it after mount instead. */
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);

  const svgRef = useRef<SVGSVGElement>(null);
  const strandARef = useRef<SVGPathElement>(null);
  const strandBRef = useRef<SVGPathElement>(null);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const badgeARefs = useRef<(SVGGElement | null)[]>([]);
  const badgeBRefs = useRef<(SVGGElement | null)[]>([]);
  const layerRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!mounted) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0;
    let smoothY = window.scrollY;
    let raf = 0;
    let last = performance.now();

    /* Reading scrollHeight forces a layout, so it is measured on resize rather
     * than every frame. Page height is otherwise stable: case-study images
     * reserve their space through aspect-ratio before they load. */
    let height = 0;
    let centerX = 0;
    let radius = 0;
    let maxScroll = 0;
    /* The helix is decoration, so it must never sit under the text. Measure the
     * real content column and take whatever gutter is left beside it: a full
     * strand when there is room, a sliver along the margin when there is not. */
    const measure = () => {
      const width = window.innerWidth;
      height = window.innerHeight;
      maxScroll = document.documentElement.scrollHeight - height;

      const shell = document.querySelector(".shell");
      const contentRight = shell ? shell.getBoundingClientRect().right : width * 0.92;
      const gutter = width - contentRight;

      if (gutter >= MIN_GUTTER) {
        centerX = contentRight + gutter / 2;
        radius = Math.min(gutter / 2 - BADGE_RADIUS, 90);
      } else {
        // Anchored past the right edge so only the near strand stays on screen.
        centerX = width - 4;
        radius = EDGE_RADIUS;
      }
      svgRef.current?.classList.toggle("tech-helix__svg--edge", gutter < MIN_GUTTER);
    };
    measure();

    // Reused across frames so a 60fps loop does not allocate two points per rung.
    const pointsA = RUNGS.map(() => ({ x: 0, y: 0 }));
    const pointsB = RUNGS.map(() => ({ x: 0, y: 0 }));
    const wasVisible: (boolean | undefined)[] = RUNGS.map(() => undefined);
    // Last known depth order per rung; a swap only happens when this flips.
    const aWasInFront: (boolean | undefined)[] = RUNGS.map(() => undefined);

    const render = (spinAngle: number) => {
      const svg = svgRef.current;
      if (!svg) return;

      const scrollRatio = maxScroll > 0 ? smoothY / maxScroll : 0;
      const span = (RUNGS.length - 1) * VERTICAL_SPACING;
      // Travel stops short of both ends so the strand never runs out on screen.
      const travel = Math.max(0, span - height - VERTICAL_SPACING * 2);
      const verticalOffset = (scrollRatio - 0.5) * travel;
      const centerY = height * 0.5 + verticalOffset;
      const totalAngle = spinAngle + scrollRatio * Math.PI * 2 * SCROLL_TURNS;

      const top = centerY - ((RUNGS.length - 1) / 2) * VERTICAL_SPACING;
      const first = Math.max(0, Math.floor(-top / VERTICAL_SPACING) - 1);
      const last = Math.min(RUNGS.length - 1, Math.ceil((height - top) / VERTICAL_SPACING) + 1);

      RUNGS.forEach((i) => {
        // Rungs off screen leave the render tree, so they cost no style or paint.
        const visible = i >= first && i <= last;
        if (visible !== wasVisible[i]) {
          wasVisible[i] = visible;
          for (const el of [lineRefs.current[i], badgeARefs.current[i], badgeBRefs.current[i]]) if (el) el.style.display = visible ? "" : "none";
        }
        if (!visible) return;

        const y = top + i * VERTICAL_SPACING;
        const a = i * TWIST_PER_RUNG + totalAngle;
        const xA = centerX + Math.cos(a) * radius;
        const zA = Math.sin(a);
        const xB = centerX + Math.cos(a + Math.PI) * radius;
        const zB = Math.sin(a + Math.PI);
        pointsA[i].x = xA; pointsA[i].y = y;
        pointsB[i].x = xB; pointsB[i].y = y;

        const scaleA = 0.75 + (zA + 1) * 0.2;
        const scaleB = 0.75 + (zB + 1) * 0.2;
        const opA = 0.35 + (zA + 1) * 0.325;
        const opB = 0.35 + (zB + 1) * 0.325;
        const aInFront = zA > zB;

        const line = lineRefs.current[i];
        if (line) {
          line.setAttribute("x1", String(xA));
          line.setAttribute("y1", String(y));
          line.setAttribute("x2", String(xB));
          line.setAttribute("y2", String(y));
          line.setAttribute("opacity", String(Math.max(opA, opB) * 0.6));
        }

        const badgeA = badgeARefs.current[i];
        if (badgeA) {
          badgeA.setAttribute("transform", `translate(${xA} ${y}) scale(${scaleA})`);
          badgeA.setAttribute("opacity", String(opA));
        }
        const badgeB = badgeBRefs.current[i];
        if (badgeB) {
          badgeB.setAttribute("transform", `translate(${xB} ${y}) scale(${scaleB})`);
          badgeB.setAttribute("opacity", String(opB));
        }
        /* Reorder so the nearer base of the pair paints on top. Each pair spends
         * most of its rotation on the same side, so this fires on a handful of
         * rungs per frame instead of moving every node. */
        if (badgeA && badgeB && aWasInFront[i] !== aInFront) {
          aWasInFront[i] = aInFront;
          if (aInFront) badgeB.after(badgeA);
          else badgeA.after(badgeB);
        }
      });

      const smooth = (points: { x: number; y: number }[]) => {
        if (!points.length) return "";
        let d = `M ${points[0].x} ${points[0].y}`;
        for (let i = 0; i < points.length - 1; i++) {
          const midX = (points[i].x + points[i + 1].x) / 2;
          const midY = (points[i].y + points[i + 1].y) / 2;
          d += ` Q ${points[i].x} ${points[i].y}, ${midX} ${midY}`;
        }
        const lastPoint = points[points.length - 1];
        d += ` L ${lastPoint.x} ${lastPoint.y}`;
        return d;
      };
      strandARef.current?.setAttribute("d", smooth(pointsA.slice(first, last + 1)));
      strandBRef.current?.setAttribute("d", smooth(pointsB.slice(first, last + 1)));
    };

    const onResize = () => {
      measure();
      // The animation loop picks the new values up on its own; a static render
      // has to be told to redraw.
      if (reduceMotion) render(0);
    };
    window.addEventListener("resize", onResize, { passive: true });

    if (reduceMotion) {
      render(0);
      return () => window.removeEventListener("resize", onResize);
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const moving = Math.abs(window.scrollY - smoothY) > 0.5;
      if (!moving && now - last < IDLE_FRAME_MS - 4) return;
      const dt = Math.min(now - last, 64);
      last = now;
      /* The helix trails the page with a little inertia and spins harder the
       * faster you scroll, then settles back to its idle turn. */
      const step = (window.scrollY - smoothY) * (1 - Math.exp(-dt / SCROLL_EASING_MS));
      smoothY += step;
      angle += SPIN_SPEED * dt + step * SCROLL_KICK;
      render(angle);
    };
    render(angle);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [mounted]);

  /* The bases on screen grow back in with their new icon. */
  const strandKey = strand.map((base) => base.name).join();
  useEffect(() => {
    if (!mounted || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    [...badgeARefs.current, ...badgeBRefs.current].forEach((el, i) => {
      if (!el || el.style.display === "none") return;
      el.firstElementChild?.animate([{ transform: "scale(0) rotate(-120deg)" }, { transform: "none" }], { duration: 520, delay: (i % 12) * 35, easing: "cubic-bezier(0.2, 0, 0, 1)", fill: "backwards" });
    });
  }, [mounted, strandKey]);

  if (!mounted) return <div className="tech-helix" aria-hidden="true" />;

  return (
    <div className="tech-helix" aria-hidden="true">
      <svg ref={svgRef} className="tech-helix__svg">
        <path ref={strandARef} className="tech-helix__strand" />
        <path ref={strandBRef} className="tech-helix__strand" />
        <g>
          {RUNGS.map((i) => (
            <line key={i} ref={(el) => { lineRefs.current[i] = el; }} className="tech-helix__bond" />
          ))}
        </g>
        {/* Each pair is emitted adjacent so depth ordering is a swap between two
            siblings rather than a re-append of the whole layer. */}
        <g ref={layerRef}>
          {RUNGS.map((i) => (
            <Fragment key={i}>
              <g ref={(el) => { badgeARefs.current[i] = el; }}><Base base={strand[(i * 2) % strand.length]} /></g>
              <g ref={(el) => { badgeBRefs.current[i] = el; }}><Base base={strand[(i * 2 + 1) % strand.length]} /></g>
            </Fragment>
          ))}
        </g>
      </svg>
    </div>
  );
}

const Base = memo(function Base({ base }: { base: HelixBase }) {
  return (
    <g className="tech-helix__badge" style={{ "--base": base.color } as React.CSSProperties}>
      <circle r="17" />
      <g transform={`scale(${HELIX_ICON_SCALE}) translate(-12, -12)`}>
        <use href={`/icons.svg#${base.icon}`} width="24" height="24" />
      </g>
    </g>
  );
});

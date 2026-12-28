"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ElevatorDoors } from "@/components/ui/ElevatorDoors";
import { PORTRAIT, PORTRAIT_STROKE } from "@/components/ui/avatarPaths";
import { LOGO_VIEWBOX, WORDMARK_LINE_1, WORDMARK_LINE_2 } from "@/components/ui/logoIntroPaths";

// Timeline, in ms: draw -> fill -> hold -> the drawing fades -> the doors open on the page.
const DRAW_MS = 1200;
const FILL_AT = 1560; // after the last contour (latest delay 340ms + DRAW_MS) has finished drawing
const FILL_MS = 450;
const FADE_AT = 2250;
const FADE_MS = 300;
const OPEN_AT = 2450;
const TOTAL_MS = 3400;
const REDUCED_HOLD_MS = 1200;
const SEEN_KEY = "intro-seen";

const GLYPH_STROKE = 0.1;

const WORDMARK = [...WORDMARK_LINE_1, ...WORDMARK_LINE_2];

// Contours in drawing order: the portrait strokes (top of the hair first), then the two wordmark lines.
const WORDMARK_AT = PORTRAIT.length;
const CONTOURS: { d: string; delay: number; width: number }[] = [
  ...PORTRAIT.map((d, i) => ({ d, delay: (340 * i) / (PORTRAIT.length - 1), width: PORTRAIT_STROKE })),
  ...WORDMARK.map((glyph) => ({ ...glyph, width: GLYPH_STROKE })),
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(v));

export const LogoIntro = () => {
  const [done, setDone] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<SVGGElement>(null);
  const outlineRef = useRef<SVGGElement>(null);
  const filledRef = useRef<SVGGElement>(null);
  const strokeRefs = useRef<(SVGPathElement | null)[]>([]);

  // The clock lives in refs so the animation loop never re-renders React.
  const clock = useRef({ elapsed: 0, last: null as number | null, raf: 0 });
  const gates = useRef({ hidden: false, offscreen: false, reduced: false });

  const render = useCallback((time: number) => {
    strokeRefs.current.forEach((path, i) => {
      if (!path) return;
      const progress = ease((time - CONTOURS[i].delay) / DRAW_MS);
      path.style.strokeDashoffset = String(1 - progress);
      // A zero-length dash would still paint a round cap, so hide the stroke until it has started.
      path.style.strokeOpacity = progress > 0 ? "1" : "0";
    });
    const fill = ease((time - FILL_AT) / FILL_MS);
    const fade = 1 - ease((time - FADE_AT) / FADE_MS);
    const away = 101 * ease((time - OPEN_AT) / (TOTAL_MS - OPEN_AT));
    if (filledRef.current) filledRef.current.style.opacity = String(fill);
    if (outlineRef.current) outlineRef.current.style.opacity = String(1 - fill);
    if (logoRef.current) logoRef.current.style.opacity = String(fade);
    if (leftDoorRef.current) leftDoorRef.current.style.transform = `translate3d(${-away}%, 0, 0)`;
    if (rightDoorRef.current) rightDoorRef.current.style.transform = `translate3d(${away}%, 0, 0)`;
  }, []);

  const finish = useCallback(() => {
    cancelAnimationFrame(clock.current.raf);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    setDone(true);
  }, []);

  useEffect(() => {
    // Returning visitors in the same session skip it: an inline script in <head> already hides the overlay via CSS.
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {}

    const root = rootRef.current;
    const state = gates.current;
    const time = clock.current;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    const frame = (now: number) => {
      // Elapsed time only advances while running, so a suspended tab never "catches up".
      if (time.last !== null) time.elapsed += Math.min(now - time.last, 100);
      time.last = now;
      if (time.elapsed >= TOTAL_MS) {
        render(TOTAL_MS);
        finish();
        return;
      }
      render(time.elapsed);
      time.raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      const running = !state.hidden && !state.offscreen && !state.reduced;
      cancelAnimationFrame(time.raf);
      time.last = null;
      if (running) time.raf = requestAnimationFrame(frame);
    };

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let holdTimer: number | undefined;

    const applyReduced = () => {
      state.reduced = reducedQuery.matches;
      window.clearTimeout(holdTimer);
      if (state.reduced) {
        // Show the finished logo for a moment, then continue to the page.
        render(FILL_AT + FILL_MS);
        holdTimer = window.setTimeout(finish, REDUCED_HOLD_MS);
      } else {
        time.elapsed = 0;
        render(0);
      }
      sync();
    };

    const onVisibility = () => {
      state.hidden = document.hidden;
      sync();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };

    const observer = new IntersectionObserver(([entry]) => {
      state.offscreen = !entry.isIntersecting;
      sync();
    });
    if (root) observer.observe(root);

    state.hidden = document.hidden;
    render(0);
    applyReduced();

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("keydown", onKey);
    reducedQuery.addEventListener("change", applyReduced);

    return () => {
      cancelAnimationFrame(time.raf);
      window.clearTimeout(holdTimer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("keydown", onKey);
      reducedQuery.removeEventListener("change", applyReduced);
      html.style.overflow = previousOverflow;
    };
  }, [finish, render]);

  // Release the scroll lock as soon as the overlay is gone.
  useEffect(() => {
    if (done) document.documentElement.style.overflow = "";
  }, [done]);

  if (done) return null;

  const stroke = (index: number) => (
    <path
      key={index}
      ref={(node) => {
        strokeRefs.current[index] = node;
      }}
      d={CONTOURS[index].d}
      pathLength={1}
      strokeWidth={CONTOURS[index].width}
      style={{ strokeDasharray: 1, strokeDashoffset: 1, strokeOpacity: 0 }}
    />
  );

  return (
    <div
      ref={rootRef}
      data-logo-intro
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden"
    >
      <div aria-hidden className="absolute inset-0">
        <ElevatorDoors leftRef={leftDoorRef} rightRef={rightDoorRef} closed />
      </div>

      <svg
        viewBox={LOGO_VIEWBOX}
        role="img"
        aria-label="made by Sandro"
        className="relative h-auto w-[clamp(280px,58vw,620px)] max-w-[84vw] max-[500px]:w-[84vw]"
      >
        <g ref={logoRef}>
          <g
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-white"
          >
            {PORTRAIT.map((_, i) => stroke(i))}
          </g>
          <g
            ref={outlineRef}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-white"
          >
            {WORDMARK.map((_, i) => stroke(WORDMARK_AT + i))}
          </g>
          <g ref={filledRef} style={{ opacity: 0 }}>
            {WORDMARK.map((glyph, i) => (
              <path key={i} d={glyph.d} className="fill-white" />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
};

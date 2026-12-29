"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "01#$%&<>/{}[]=+*?";
const STEP = 45; // ms between glyphs
const PER_LETTER = 130; // ms each letter takes to settle after the one before

// A word that arrives encrypted and settles letter by letter, once, when it comes on screen; and again on hover. The
// real letters always hold the space, so nothing around it moves.
export const DecodeText = ({ children }: { children: string }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...root.querySelectorAll<HTMLElement>("[data-letter]")];
    let timer = 0;

    const settle = (letter: HTMLElement) => {
      letter.style.color = "";
      delete letter.dataset.glyph;
    };
    const run = () => {
      window.clearInterval(timer);
      const start = performance.now();
      timer = window.setInterval(() => {
        const elapsed = performance.now() - start;
        letters.forEach((letter, i) => {
          if (elapsed > (i + 2) * PER_LETTER) return settle(letter);
          letter.style.color = "transparent";
          letter.dataset.glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        });
        if (elapsed > (letters.length + 2) * PER_LETTER) window.clearInterval(timer);
      }, STEP);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        run();
        observer.disconnect();
      },
      { threshold: 0.6 }
    );
    observer.observe(root);
    root.addEventListener("pointerenter", run);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      root.removeEventListener("pointerenter", run);
      letters.forEach(settle);
    };
  }, []);

  return (
    <span ref={ref} className="inline-block">
      <span className="sr-only">{children}</span>
      <span aria-hidden>
        {[...children].map((letter, i) => (
          <span key={i} data-letter className="decode-letter">
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
};

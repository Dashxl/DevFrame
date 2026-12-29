"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Line = { code: string; tone?: "bad" | "good" };

type Props = {
  /** Both versions have the same number of lines, so the beam always falls between two of them. */
  before: Line[];
  after: Line[];
  labels: { before: string; after: string; group: string };
  className?: string;
};

// A beam reads old code from top to bottom and leaves the cleaned version behind it. It runs once when it comes on
// screen; then the two buttons run it either way, and with a mouse it follows the pointer.
export const CodeWipe = ({ before, after, labels, className }: Props) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [clean, setClean] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // A moment to see the old code first.
        timer = window.setTimeout(() => setClean(true), 900);
      },
      { threshold: 0.7 }
    );
    observer.observe(root);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const block = (lines: Line[]) => (
    <pre className="px-4 py-4 md:px-6">
      {lines.map((line, i) => (
        <span
          key={i}
          className={cn(
            "-mx-2 block rounded px-2",
            line.tone === "bad" && "bg-[#ff5c5c]/20 text-[#ffb3b3]",
            line.tone === "good" && "bg-violet/20 text-[#e4ccff]"
          )}
        >
          {line.code}
        </span>
      ))}
    </pre>
  );

  const options = [
    { label: labels.before, value: false },
    { label: labels.after, value: true },
  ];

  return (
    <div
      ref={rootRef}
      className={cn("overflow-hidden rounded-xl bg-steel-950 text-white ring-1 ring-white/15 md:rounded-2xl", className)}
    >
      <div role="group" aria-label={labels.group} className="flex gap-1 border-b border-white/10 p-1.5 text-sm font-semibold">
        {options.map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={clean === option.value}
            onClick={() => setClean(option.value)}
            className={cn(
              "h-9 rounded-lg px-3 transition-colors focus-visible:-outline-offset-2 md:px-4",
              clean === option.value ? "bg-white/15" : "text-white/70 hover:text-white"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div
        className="code-wipe relative font-mono text-[clamp(0.6875rem,3.05vw,0.875rem)] leading-[1.75]"
        data-following={hovered !== null || undefined}
        style={{ "--cut": `${hovered ?? (clean ? 100 : 0)}%` } as React.CSSProperties}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const box = e.currentTarget.getBoundingClientRect();
          setHovered(Math.round(((e.clientY - box.top) / box.height) * 1000) / 10);
        }}
        onPointerLeave={() => setHovered(null)}
      >
        <div className="code-before" aria-hidden={clean}>
          {block(before)}
        </div>
        <div className="code-after absolute inset-0" aria-hidden={!clean}>
          {block(after)}
        </div>
        <span aria-hidden className="code-beam" />
      </div>
    </div>
  );
};

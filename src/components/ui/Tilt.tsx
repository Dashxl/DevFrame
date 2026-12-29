"use client";

import { useRef, type ReactNode } from "react";

// Two layers with depth: .tilt-back leans in perspective and .tilt-front floats over it. Both follow the mouse.
export const Tilt = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const lean = (x: number, y: number) => {
    ref.current?.style.setProperty("--lean-x", x.toFixed(3));
    ref.current?.style.setProperty("--lean-y", y.toFixed(3));
  };
  return (
    <div
      ref={ref}
      className="tilt"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        lean(((e.clientX - box.left) / box.width) * 2 - 1, ((e.clientY - box.top) / box.height) * 2 - 1);
      }}
      onPointerLeave={() => lean(0, 0)}
    >
      {children}
    </div>
  );
};

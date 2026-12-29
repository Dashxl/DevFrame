import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";

type Props = {
  leftRef: Ref<HTMLDivElement>;
  rightRef: Ref<HTMLDivElement>;
  /** Painted across both doors: it splits in half when they open. */
  mark?: ReactNode;
  /** Doors start closed (the intro) or tucked away at the sides (the ride). */
  closed?: boolean;
};

// Two brushed steel panels that meet at the center. Whoever renders them moves them through the refs.
export const ElevatorDoors = ({ leftRef, rightRef, mark, closed = false }: Props) => {
  const half = (side: "left" | "right") =>
    mark && (
      <div
        className={cn(
          "absolute top-1/2 w-[min(92svh,128vw)] -translate-x-1/2 -translate-y-1/2",
          side === "left" ? "left-full" : "left-0"
        )}
      >
        {mark}
      </div>
    );

  return (
    <>
      <div
        ref={leftRef}
        className="steel-door steel-door-left absolute inset-y-0 left-0 w-1/2 overflow-hidden will-change-transform"
        style={{ transform: closed ? undefined : "translate3d(-101%, 0, 0)" }}
      >
        {half("left")}
      </div>
      <div
        ref={rightRef}
        className="steel-door steel-door-right absolute inset-y-0 right-0 w-1/2 overflow-hidden will-change-transform"
        style={{ transform: closed ? undefined : "translate3d(101%, 0, 0)" }}
      >
        {half("right")}
      </div>
    </>
  );
};

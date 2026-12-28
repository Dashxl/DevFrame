import type { Ref } from "react";
import { cn } from "@/lib/utils";

type Props = {
  leftRef: Ref<HTMLDivElement>;
  rightRef: Ref<HTMLDivElement>;
  /** Floor painted across both doors: it splits in half when they open. */
  floor?: string;
  /** Doors start closed (the intro) or tucked away at the sides (the ride). */
  closed?: boolean;
};

// Two brushed steel panels that meet at the center. Whoever renders them moves them through the refs.
export const ElevatorDoors = ({ leftRef, rightRef, floor, closed = false }: Props) => {
  const digit = (side: "left" | "right") =>
    floor && (
      <span
        className={cn(
          "display-tall absolute top-1/2 -translate-x-1/2 -translate-y-[46%] text-[min(78svh,120vw)] text-white/90",
          side === "left" ? "left-full" : "left-0"
        )}
      >
        {floor}
      </span>
    );

  return (
    <>
      <div
        ref={leftRef}
        className="steel-door steel-door-left absolute inset-y-0 left-0 w-1/2 overflow-hidden will-change-transform"
        style={{ transform: closed ? undefined : "translate3d(-101%, 0, 0)" }}
      >
        {digit("left")}
      </div>
      <div
        ref={rightRef}
        className="steel-door steel-door-right absolute inset-y-0 right-0 w-1/2 overflow-hidden will-change-transform"
        style={{ transform: closed ? undefined : "translate3d(101%, 0, 0)" }}
      >
        {digit("right")}
      </div>
    </>
  );
};

import type { Ref } from "react";

type Props = {
  leftRef: Ref<HTMLDivElement>;
  rightRef: Ref<HTMLDivElement>;
  /** Doors start closed (the intro) or tucked away at the sides (the ride). */
  closed?: boolean;
};

// Two brushed steel panels that meet at the center. Whoever renders them moves them through the refs.
export const ElevatorDoors = ({ leftRef, rightRef, closed = false }: Props) => (
  <>
    <div
      ref={leftRef}
      className="steel-door steel-door-left absolute inset-y-0 left-0 w-1/2 overflow-hidden will-change-transform"
      style={{ transform: closed ? undefined : "translate3d(-101%, 0, 0)" }}
    />
    <div
      ref={rightRef}
      className="steel-door steel-door-right absolute inset-y-0 right-0 w-1/2 overflow-hidden will-change-transform"
      style={{ transform: closed ? undefined : "translate3d(101%, 0, 0)" }}
    />
  </>
);

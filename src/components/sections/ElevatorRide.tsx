"use client";

import { useEffect, useRef } from "react";
import { Burst } from "@/components/ui/Burst";
import { ElevatorDoors } from "@/components/ui/ElevatorDoors";
import { HeroScene } from "@/components/sections/HeroScene";
import { AntojaScene } from "@/components/sections/AntojaScene";

// Scroll progress of each moment of the ride.
const CLOSE_FROM = 0.1;
const CLOSED_AT = 0.42;
const OPEN_FROM = 0.52;
const OPENED_AT = 0.86;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (v: number) => (1 - Math.cos(Math.PI * clamp01(v))) / 2;

// The first screen stays pinned while the doors close over it, and they open again on Antoja, one floor below.
// Everything derives from the scroll position, so scrolling back runs the ride in reverse. With reduced motion there
// are no doors: both screens simply follow one another.
export const ElevatorRide = () => {
  const rideRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ride = rideRef.current;
    const frame = frameRef.current;
    const hero = heroRef.current;
    const next = nextRef.current;
    if (!ride || !frame || !hero || !next) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const update = () => {
      raf = 0;
      if (reduced.matches) {
        hero.style.visibility = "";
        next.style.visibility = "";
        return;
      }
      const range = ride.offsetHeight - frame.offsetHeight;
      const p = range > 0 ? clamp01(-ride.getBoundingClientRect().top / range) : 0;
      const closed =
        p < OPEN_FROM
          ? easeInOut((p - CLOSE_FROM) / (CLOSED_AT - CLOSE_FROM))
          : 1 - easeInOut((p - OPEN_FROM) / (OPENED_AT - OPEN_FROM));
      const away = 101 * (1 - closed);
      if (leftRef.current) leftRef.current.style.transform = `translate3d(${-away}%, 0, 0)`;
      if (rightRef.current) rightRef.current.style.transform = `translate3d(${away}%, 0, 0)`;

      // Antoja's firework, painted on the doors, turns as they move.
      ride.style.setProperty("--spin", `${(p * 300).toFixed(1)}deg`);

      // The scenes swap behind the closed doors.
      const arrived = p >= (CLOSED_AT + OPEN_FROM) / 2;
      hero.style.visibility = arrived ? "hidden" : "visible";
      next.style.visibility = arrived ? "visible" : "hidden";
      // The cabin settles as it stops at the floor.
      next.style.setProperty("--arrive", String(1 - easeInOut((p - OPEN_FROM) / (OPENED_AT - OPEN_FROM))));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div ref={rideRef} id="top" data-floor="top" data-ride className="relative h-[320svh] bg-chile motion-reduce:h-auto">
      {/* Where the display changes floor, and where the "Antoja" link lands: the end of the ride. */}
      <span data-floor="antoja" aria-hidden className="absolute top-[148svh] h-px w-px motion-reduce:top-[100svh]" />
      <span id="antoja" className="absolute bottom-0 h-svh w-px" />

      <div
        ref={frameRef}
        data-ride-frame
        className="sticky top-0 h-svh overflow-hidden bg-steel-950 motion-reduce:static motion-reduce:h-auto"
      >
        <div ref={heroRef} data-ride-scene className="absolute inset-0 motion-reduce:relative motion-reduce:h-svh">
          <HeroScene />
        </div>
        <div
          ref={nextRef}
          data-ride-scene
          className="invisible absolute inset-0 motion-reduce:visible motion-reduce:relative motion-reduce:h-svh"
        >
          <AntojaScene />
        </div>
        <div data-ride-doors aria-hidden className="pointer-events-none absolute inset-0 motion-reduce:hidden">
          <ElevatorDoors leftRef={leftRef} rightRef={rightRef} mark={<Burst rays="#f6b93b" dots="#e63a27" className="door-burst" />} />
        </div>
      </div>
    </div>
  );
};

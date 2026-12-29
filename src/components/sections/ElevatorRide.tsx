"use client";

import { useEffect, useRef } from "react";
import { ElevatorDoors } from "@/components/ui/ElevatorDoors";
import { HeroScene } from "@/components/sections/HeroScene";
import { AntojaScene } from "@/components/sections/AntojaScene";

// Scroll progress of each moment of the ride. The same numbers are in globals.css (.ride), for the browsers that can
// run it without JavaScript.
const CLOSE_FROM = 0.1;
const CLOSED_AT = 0.42;
const SWAP_AT = 0.445;
const OPEN_FROM = 0.47;
const OPENED_AT = 0.86;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (v: number) => (1 - Math.cos(Math.PI * clamp01(v))) / 2;

// The first screen stays pinned while the doors close over it, and they open again on Antoja, one floor below.
// Everything derives from the scroll position, so scrolling back runs the ride in reverse. With reduced motion there
// are no doors: both screens simply follow one another.
//
// To stay smooth on phones, both scenes are painted from the start, Antoja under the first one, and the ride only
// moves finished layers: the doors, the first scene (which leaves behind the closed doors) and Antoja's phones.
export const ElevatorRide = () => {
  const rideRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  // Once the first scene has left, its links cannot be reached with the keyboard either.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => {
      hero.inert = !entry.isIntersecting;
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  // Browsers without scroll timelines get the same ride from here.
  useEffect(() => {
    const ride = rideRef.current;
    const hero = heroRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    if (!ride || !hero || !left || !right || CSS.supports("animation-timeline: view()")) return;

    const settle = ride.querySelector<HTMLElement>(".ride-settle");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let start = 0;
    let range = 1;

    const update = () => {
      raf = 0;
      if (reduced.matches) {
        hero.style.transform = "";
        if (settle) settle.style.transform = "";
        return;
      }
      const p = clamp01((window.scrollY - start) / range);
      const opening = easeInOut((p - OPEN_FROM) / (OPENED_AT - OPEN_FROM));
      const closed = p < OPEN_FROM ? easeInOut((p - CLOSE_FROM) / (CLOSED_AT - CLOSE_FROM)) : 1 - opening;
      const away = 101 * (1 - closed);
      left.style.transform = `translate3d(${-away}%, 0, 0)`;
      right.style.transform = `translate3d(${away}%, 0, 0)`;
      hero.style.transform = p < SWAP_AT ? "translate3d(0, 0, 0)" : "translate3d(0, -110%, 0)";
      if (settle) settle.style.transform = `translate3d(0, ${16 * (1 - opening)}%, 0)`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const measure = () => {
      start = ride.getBoundingClientRect().top + window.scrollY;
      range = Math.max(1, ride.offsetHeight - hero.offsetHeight);
      schedule();
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
    };
  }, []);

  return (
    <div ref={rideRef} id="top" data-floor="top" data-ride className="ride relative h-[320svh] bg-steel-950 motion-reduce:h-auto">
      {/* Where the display changes section, and where the "Antoja" link lands: the end of the ride. */}
      <span data-floor="antoja" aria-hidden className="absolute top-[148svh] h-px w-px motion-reduce:top-[100svh]" />
      <span id="antoja" className="absolute bottom-0 h-lvh w-px" />

      {/* As tall as the screen gets when the phone's browser hides its bar, so nothing shows under the doors. */}
      <div
        data-ride-frame
        className="sticky top-0 h-lvh overflow-hidden bg-steel-950 motion-reduce:static motion-reduce:h-auto"
      >
        <div
          ref={heroRef}
          data-ride-scene
          className="ride-hero absolute inset-0 z-10 bg-steel-950 motion-reduce:relative motion-reduce:h-svh"
        >
          <div className="h-svh">
            <HeroScene />
          </div>
        </div>
        <div data-ride-scene className="absolute inset-0 motion-reduce:relative motion-reduce:h-svh">
          <AntojaScene />
        </div>
        <div data-ride-doors aria-hidden className="pointer-events-none absolute inset-0 z-20 motion-reduce:hidden">
          <ElevatorDoors leftRef={leftRef} rightRef={rightRef} />
        </div>
      </div>
    </div>
  );
};

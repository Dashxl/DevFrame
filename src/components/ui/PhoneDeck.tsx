"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Burst } from "@/components/ui/Burst";

type Screen = { src: string; alt: string; caption: string };

type Props = {
  /** One hand of screens per app. All of them stay mounted, so changing app never waits for an image. */
  hands: Screen[][];
  active: number;
  /** Which screen of the active hand is in front. */
  front: number;
  onFront: (index: number) => void;
};

// Phones tossed on the table like cards. Changing app gathers the hand and deals the next one; tapping a phone at the
// back brings it to the front. Where each slot sits, and how it moves, lives in globals.css (.deck).
export const PhoneDeck = ({ hands, active, front, onFront }: Props) => {
  const deckRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const swiped = useRef(false);
  const [dealt, setDealt] = useState(false);

  // The first hand is dealt when the deck comes on screen.
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setDealt(true);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );
    observer.observe(deck);
    return () => observer.disconnect();
  }, []);

  const lean = (x: number, y: number) => {
    deckRef.current?.style.setProperty("--lean-x", x.toFixed(3));
    deckRef.current?.style.setProperty("--lean-y", y.toFixed(3));
  };

  return (
    <div
      ref={deckRef}
      className="deck"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        lean(((e.clientX - box.left) / box.width) * 2 - 1, ((e.clientY - box.top) / box.height) * 2 - 1);
      }}
      onPointerLeave={() => lean(0, 0)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        swiped.current = false;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) < 40) return;
        swiped.current = true;
        const count = hands[active].length;
        onFront((front + (moved < 0 ? 1 : count - 1)) % count);
      }}
    >
      <Burst rays="#e63a27" dots="#f6b93b" className="deck-burst" />
      {hands.map((screens, hand) => (
        <div key={hand} className="deck-hand" data-dealt={(dealt && hand === active) || undefined}>
          {screens.map((screen, i) => {
            const slot = (i - front + screens.length) % screens.length;
            return (
              <button
                key={screen.src}
                type="button"
                className="deck-phone"
                data-slot={slot}
                aria-current={slot === 0 ? "true" : undefined}
                onClick={() => {
                  // A swipe also ends in a click on some browsers; it has already moved the deck.
                  if (swiped.current) {
                    swiped.current = false;
                    return;
                  }
                  onFront(slot === 0 ? (i + 1) % screens.length : i);
                }}
              >
                <span className="deck-lean">
                  <span aria-hidden className="deck-shadow" />
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    width={582}
                    height={1130}
                    sizes="(min-width: 1024px) 24vw, (min-width: 768px) 38vw, 60vw"
                    draggable={false}
                    className="relative h-auto w-full"
                  />
                  <span className="deck-label">{screen.caption}</span>
                </span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};

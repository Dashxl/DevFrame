"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { IPhone } from "@/components/ui/IPhone";
import { PhoneBody } from "@/components/ui/PhoneBody";
import { cn } from "@/lib/utils";

const SIZES = "(min-width: 1024px) 24vw, (min-width: 768px) 38vw, 60vw";

type Screen = { src: string; alt: string; caption: string };

type Props = {
  /** "toss": cards on a table. "arc": a carousel, with the side phones turned toward the middle. */
  layout: "toss" | "arc";
  /** What the phones stand on, behind them. */
  backdrop: ReactNode;
  /** Pixel size of images that already show their phone. Without it they are bare screens, and an iPhone is drawn. */
  size?: { width: number; height: number };
  /** One hand of screens per app. All of them stay mounted, so changing app never waits for an image. */
  hands: Screen[][];
  active: number;
  /** Which screen of the active hand is in front. */
  front: number;
  onFront: (index: number) => void;
};

// A hand of phones. Changing app gathers the hand and deals the next one; tapping a phone at the
// back brings it to the front. Where each slot sits, and how it moves, lives in globals.css (.deck).
export const PhoneDeck = ({ layout, backdrop, size, hands, active, front, onFront }: Props) => {
  const deckRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const swiped = useRef(false);
  const [dealt, setDealt] = useState(false);
  const [live, setLive] = useState(false);

  // The first hand is dealt when the deck comes on screen.
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Whatever keeps moving in the backdrop rests while it is off screen.
        setLive(entry.isIntersecting);
        if (entry.intersectionRatio >= 0.3) setDealt(true);
      },
      { threshold: [0, 0.3] }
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
      className={cn("deck", layout === "arc" ? "deck-arc" : "deck-toss")}
      data-dealt={dealt || undefined}
      data-live={live || undefined}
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
      {backdrop}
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
                  {size ? (
                    <>
                      <span aria-hidden className="deck-body phone-body">
                        <PhoneBody />
                      </span>
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        width={size.width}
                        height={size.height}
                        sizes={SIZES}
                        draggable={false}
                        className="deck-front relative h-auto w-full"
                      />
                      <span aria-hidden className="deck-rim" />
                    </>
                  ) : (
                    <IPhone src={screen.src} alt={screen.alt} sizes={SIZES} className="w-full" />
                  )}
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

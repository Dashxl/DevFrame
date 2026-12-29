"use client";

import { useEffect, useRef, useState } from "react";
import { Burst } from "@/components/ui/Burst";
import { PhoneBody } from "@/components/ui/PhoneBody";

type Props = {
  label: string;
  order: { title: string; detail: string };
  badge: { big: string; small: string };
  tag: string;
};

const FLAGS = ["#e63a27", "#158052", "#ffffff", "#ef7a56", "#158052", "#e63a27", "#ffffff"];

const Flags = () => (
  <g>
    <path d="M-4 38Q100 62 204 38" fill="none" stroke="#1d0a12" strokeWidth="0.8" />
    {FLAGS.map((color, i) => {
      const x = 5 + i * 28;
      const y = 40 + 9.5 * Math.sin(((x + 11) / 200) * Math.PI);
      return (
        <g key={i} transform={`translate(${x} ${y.toFixed(1)})`}>
          <path d="M0 0h22v21q-2.75 5-5.5 0q-2.75 5-5.5 0q-2.75 5-5.5 0q-2.75 5-5.5 0z" fill={color} />
          <g fill="#ffe3a3">
            <circle cx="11" cy="10.5" r="2.6" />
            <circle cx="11" cy="4.6" r="1.5" />
            <circle cx="11" cy="16.4" r="1.5" />
            <circle cx="5.1" cy="10.5" r="1.5" />
            <circle cx="16.9" cy="10.5" r="1.5" />
          </g>
        </g>
      );
    })}
  </g>
);

// One block of the town. It repeats, so the street never ends.
const Block = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <g fill="#fbf5ec">
      <path d="M8 262v-52h12v-9l7-10l7 10v9h26v-9l7-10l7 10v9h10v52z" />
      <path d="M34 210q13-20 26 0z" />
    </g>
    <path d="M27 184v8M24.500 187h5M67 184v8M64.500 187h5" stroke="#1d0a12" strokeWidth="1.4" />
    <path d="M40 262v-20a7 7 0 0 1 14 0v20z" fill="#8a3a1c" />
    <g fill="#f6b93b">
      <circle cx="47" cy="221" r="5" />
      <path d="M24 214h6v-6a3 3 0 0 0-6 0zM64 214h6v-6a3 3 0 0 0-6 0z" />
    </g>
    <path d="M84 262v-42h46v42z" fill="#ef7a56" />
    <path d="M81 220h52v-6h-52z" fill="#97200f" />
    <path d="M91 262v-23h13v23z" fill="#1d0a12" />
    <path d="M111 229h13v14h-13z" fill="#ffe3a3" />
    <path d="M130 262v-58h38v58z" fill="#2aa777" />
    <path d="M127 204h44v-6h-44z" fill="#0e5c3a" />
    <path d="M137 212h9v13h-9zM152 212h9v13h-9z" fill="#ffe3a3" />
    <path d="M132 236h34l4 9h-42z" fill="#fff" />
    <path d="M138.500 236h7l-1 9h-8zM152.500 236h7l2.500 9h-8z" fill="#e63a27" />
    <path d="M143 262v-17h13v17z" fill="#1d0a12" />
    <path d="M168 262v-38h34v38z" fill="#f6b93b" />
    <path d="M165 224h40v-6h-40z" fill="#c22e1e" />
    <path d="M178 262v-22h13v22z" fill="#8a3a1c" />
  </g>
);

const Scene = () => (
  <svg viewBox="0 0 200 413" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
    <path d="M0 214q46-34 98-12t102-18v100h-200z" fill="#7cc08f" />
    <path d="M0 236q60-30 110-8t90-10v60h-200z" fill="#158052" />
    <g className="scene-town">
      <Block x={-200} />
      <Block x={0} />
    </g>
    <path d="M0 262h200v11h-200z" fill="#e9d3a8" />
    <path d="M0 273h200v140h-200z" fill="#1d0a12" />
    <path className="scene-road" d="M-40 318h280" stroke="#f6b93b" strokeWidth="4" strokeDasharray="22 18" />
    <Flags />
  </svg>
);

const Wheel = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 182)`}>
    <circle r="28" fill="#54424f" stroke="#7d6a78" strokeWidth="4" />
    <circle r="17" fill="#fbf5ec" />
    <path className="scene-wheel" d="M-15 0h30M0-15v30M-10.600-10.600l21.200 21.200M10.600-10.600l-21.200 21.200" stroke="#8d8390" strokeWidth="2.6" />
    <circle r="5.500" fill="#1d0a12" />
  </g>
);

const Rider = () => (
  <svg viewBox="0 0 300 220" className="brand-phone-rider">
    <ellipse cx="148" cy="211" rx="124" ry="7" fill="#000" opacity="0.4" />
    <g stroke="#fbf5ec" strokeWidth="5" strokeLinecap="round" className="scene-wind">
      <path d="M276 96h20M282 128h16M272 158h24" />
    </g>
    <Wheel x={60} />
    <Wheel x={228} />
    <g className="scene-bob" strokeLinecap="round" strokeLinejoin="round">
      {/* The scooter */}
      <path d="M103 88L62 180" stroke="#c9c2cc" strokeWidth="9" />
      <path d="M24 170a37 37 0 0 1 70-9" fill="none" stroke="#c22e1e" strokeWidth="11" />
      <path d="M88 166h84v13h-78q-8 0-6-13z" fill="#97200f" />
      <path d="M75 152q12-28 20-66q12-3 20 6q-2 42-15 80q-16-2-25-20z" fill="#e63a27" />
      <path d="M152 174q4-46 40-52h74q12 22-6 46q-24-24-52-2q-8 8-8 8z" fill="#e63a27" />
      <path d="M176 136q34-10 80-4" fill="none" stroke="#fbf5ec" strokeWidth="4" />
      <path d="M160 120q4-14 20-14h82q8 8 0 16h-96q-8 4-6-2z" fill="#1d0a12" />
      <circle cx="92" cy="96" r="10" fill="#ffe3a3" stroke="#97200f" strokeWidth="4" />
      <path d="M104 86l20-12" stroke="#1d0a12" strokeWidth="8" />
      {/* The box */}
      <path d="M206 106v-62q0-8 8-8h64q8 0 8 8v62z" fill="#f6b93b" />
      <path d="M206 58v-14q0-8 8-8h64q8 0 8 8v14z" fill="#e09a1c" />
      <path d="M226 80h40a20 20 0 0 1-40 0z" fill="#c22e1e" />
      <path d="M223 78h46" stroke="#fbf5ec" strokeWidth="5" />
      <path d="M238 71q-4-4 0-8M247 71q-4-4 0-8M256 71q-4-4 0-8" fill="none" stroke="#c22e1e" strokeWidth="3" />
      {/* Whoever delivers */}
      <path d="M184 108L134 118L126 160" fill="none" stroke="#2b3d63" strokeWidth="22" />
      <path d="M130 170h-24q0-12 14-13h10z" fill="#fff" stroke="#fff" strokeWidth="4" />
      <path d="M184 102L166 62" stroke="#158052" strokeWidth="36" />
      <path d="M181 84l-28 8" stroke="#ffe3a3" strokeWidth="5" />
      <path d="M164 58L146 88L122 78" fill="none" stroke="#0f6a42" strokeWidth="15" />
      <circle cx="121" cy="77" r="8" fill="#b97a50" />
      <path d="M160 44v-12" stroke="#b97a50" strokeWidth="13" />
      <circle cx="152" cy="22" r="17" fill="#b97a50" />
      <path d="M128 18a25 25 0 0 1 50 4q0 12-7 17h-10q3-12-3-17z" fill="#fbf5ec" />
      <path d="M150-6a25 25 0 0 1 9 0v26h-9z" fill="#e63a27" />
      <path d="M126 19h32" stroke="#1d0a12" strokeWidth="5" />
      <path d="M140 32q5 4 9 1" fill="none" stroke="#5c2f18" strokeWidth="2.6" />
    </g>
  </svg>
);

// A phone with a scene of Antoja inside: a delivery crossing town. The rider, the order and the stickers float at
// different heights over the glass, so they come out of the screen as the phone turns with the scroll.
export const BrandPhone = ({ label, order, badge, tag }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  // The street only moves while someone can see it.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} role="img" aria-label={label} className="brand-phone" data-live={live || undefined}>
      <div className="brand-phone-body phone-body">
        <PhoneBody />
        <div className="brand-phone-front">
          <div className="brand-phone-screen">
            <Burst rays="#f6b93b" dots="#fcd68a" className="brand-phone-burst" />
            <Scene />
            <p className="brand-phone-name display-tall">Antoja</p>
            <span className="brand-phone-island" />
            <span className="phone-glare" />
          </div>
        </div>
        <Rider />
        <div className="brand-phone-order">
          <b>{order.title}</b>
          <span>{order.detail}</span>
          <i />
        </div>
        <span className="brand-phone-badge">
          <b>{badge.big}</b>
          {badge.small}
        </span>
        <span className="brand-phone-tag">
          <svg viewBox="0 0 16 20" aria-hidden>
            <path d="M8 0a8 8 0 0 1 8 8c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 8-8z" fill="#e63a27" />
            <circle cx="8" cy="8" r="3" fill="#fff" />
          </svg>
          {tag}
        </span>
      </div>
    </div>
  );
};

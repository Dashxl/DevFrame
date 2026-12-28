"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

// The portrait taken apart: the empty elevator, the name standing inside it, and Sandro in front of the name.
export const HeroScene = () => {
  const { t } = useLang();
  const sceneRef = useRef<HTMLElement>(null);

  // The three planes shift a little with the mouse, which is what gives the cabin its depth.
  useEffect(() => {
    const scene = sceneRef.current;
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!scene) return;
    const onMove = (event: PointerEvent) => {
      if (!allowed.matches) return;
      scene.style.setProperty("--px", String(event.clientX / window.innerWidth - 0.5));
      scene.style.setProperty("--py", String(event.clientY / window.innerHeight - 0.5));
    };
    scene.addEventListener("pointermove", onMove);
    return () => scene.removeEventListener("pointermove", onMove);
  }, []);

  const plane = (depth: number) => ({
    translate: `calc(var(--px, 0) * ${depth}px) calc(var(--py, 0) * ${depth * 0.5}px)`,
  });
  const planeClass = "transition-[translate] duration-700 ease-out";

  return (
    <section ref={sceneRef} className="relative h-full overflow-hidden bg-steel-950 text-white">
      <div className={`absolute -inset-6 ${planeClass}`} style={plane(-14)}>
        <Image src="/me/elevator.webp" alt="" fill priority sizes="100vw" className="object-cover object-[50%_30%]" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-steel-950/45 via-transparent to-steel-950/95" />

      <h1
        className={`display-tall absolute inset-x-0 top-[6.25rem] uppercase wide:top-[28svh] ${planeClass}`}
        style={plane(12)}
      >
        <span className="flex flex-col items-center wide:flex-row wide:justify-between wide:px-[2.2vw]">
          <span className="text-[min(30vw,25svh)] wide:text-[min(13.5vw,46svh)]">Sandro</span>{" "}
          <span className="hidden wide:block wide:text-[min(13.5vw,46svh)]">Ramírez</span>
        </span>
        <span className="sr-only wide:hidden">Ramírez</span>
      </h1>

      {/* The figure is centered on his head, which stands in the gap between both words. */}
      <div
        className={`absolute bottom-[20svh] left-1/2 h-[58svh] wide:left-[47.6%] wide:bottom-0 wide:h-[min(77svh,50vw)] ${planeClass}`}
        style={{ ...plane(30), transform: "translateX(-65%)" }}
      >
        <Image
          src="/me/figure.webp"
          alt={t("Sandro Ramírez in an elevator, holding a coffee", "Sandro Ramírez en un elevador, con un café en la mano")}
          width={800}
          height={1272}
          priority
          sizes="49svh"
          className="h-full w-auto max-w-none"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[48svh] bg-linear-to-t from-steel-950 from-45% to-transparent wide:h-[34svh] wide:from-0% wide:to-transparent"
      />

      {/* On upright screens the surname passes in front of him instead. */}
      <p
        aria-hidden
        className="display-tall absolute inset-x-0 bottom-[33svh] text-center text-[min(27vw,21svh)] uppercase wide:hidden"
      >
        Ramírez
      </p>

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 px-5 pb-7 wide:flex-row wide:items-end wide:justify-between wide:px-[2.4vw] wide:pb-10">
        <p className="max-w-[23rem] text-pretty text-[1.05rem] leading-snug wide:text-xl wide:leading-snug">
          {t(
            "Full stack and mobile developer. I build complete products, from the database to the screen, with Flutter, Next.js and Node.js.",
            "Desarrollador full stack y móvil. Hago productos completos, de la base de datos a la pantalla, con Flutter, Next.js y Node.js."
          )}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
          <a
            href="#contact"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-steel-950 transition-colors hover:bg-cyan"
          >
            {t("Get in touch", "Escríbeme")}
            <ArrowUpRight size={18} aria-hidden />
          </a>
          <a href="#antoja" className="link-underline">
            {t("See my work", "Ver mi trabajo")}
          </a>
        </div>
      </div>
    </section>
  );
};

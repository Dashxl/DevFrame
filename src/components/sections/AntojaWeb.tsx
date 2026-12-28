"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const URL = "https://antoja.com.mx";

// Real captures of the site, whole page, at 1200px wide.
const editions = [
  { id: "todo-el-ano", height: 9166 },
  { id: "navidad", height: 7147 },
  { id: "ano-nuevo", height: 9887 },
] as const;

export const AntojaWeb = () => {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  // The tour only runs while the frame is on screen, and it starts paused for those who prefer less motion.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(frame);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(reduced.matches);
    sync();
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  const labels = [
    t("All year round", "Todo el año"),
    t("Christmas 2026", "Navidad 2026"),
    t("New Year 2027", "Año Nuevo 2027"),
  ];
  const edition = editions[active];

  const details = [
    {
      title: t("It dresses for the season", "Se viste de temporada"),
      desc: t(
        "Snow and string lights in December; papel picado, fireworks and a countdown for New Year.",
        "Nieve y luces en diciembre; papel picado, fuegos artificiales y cuenta regresiva para Año Nuevo."
      ),
    },
    {
      title: t("It signs up restaurants", "Da de alta negocios"),
      desc: t(
        "A registration form, checked in the browser and sent to the same backend the apps use.",
        "Un formulario de registro que se valida en el navegador y llega al mismo backend de las apps."
      ),
    },
    {
      title: t("It explains the coverage", "Explica la cobertura"),
      desc: t(
        "7 km around the center of Santiago Ixcuintla, with its neighborhoods and nearby towns.",
        "7 km a la redonda del centro de Santiago Ixcuintla, con sus colonias y localidades."
      ),
    },
  ];

  return (
    <section id="antoja-web" data-floor="antoja-web" className="overflow-x-clip bg-maiz px-5 pb-20 pt-28 text-noche md:px-[2.4vw] md:pb-28 md:pt-36">
      <div className="mx-auto max-w-[88rem]">
        <h2 className="display-tall text-[clamp(3.6rem,17.2vw,17rem)]">antoja.com.mx</h2>
        <div className="mt-8 flex flex-col gap-6 md:mt-12 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl text-pretty text-xl font-medium leading-snug md:text-2xl md:leading-snug">
            {t(
              "Antoja's website is my work too. I designed and built it with a teammate, from the first version to the full redesign it has today.",
              "La página de Antoja también es trabajo mío. La diseñé y programé con un compañero, desde la primera versión hasta el rediseño completo que tiene hoy."
            )}
          </p>
          <a
            href={URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-noche px-6 font-semibold text-white transition-colors hover:bg-chile md:self-auto"
          >
            {t("Visit the site", "Visitar el sitio")}
            <ArrowUpRight size={18} aria-hidden />
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 md:mt-16">
          <div role="tablist" aria-label={t("Editions of the site", "Ediciones del sitio")} className="flex flex-wrap gap-2">
            {labels.map((label, i) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls="antoja-web-panel"
                onClick={() => setActive(i)}
                className={cn(
                  "h-11 rounded-full px-5 font-semibold transition-colors",
                  i === active ? "bg-noche text-white" : "bg-noche/10 hover:bg-noche/20"
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="inline-flex h-11 items-center gap-2 font-semibold"
          >
            {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
            {paused ? t("Tour the page", "Recorrer la página") : t("Pause the tour", "Pausar el recorrido")}
          </button>
        </div>

        <div id="antoja-web-panel" role="tabpanel" aria-label={labels[active]} className="relative mt-5 md:pr-[9vw]">
          <div className="overflow-hidden rounded-xl bg-noche shadow-[0_30px_70px_-20px_rgb(29_10_18/0.55)] md:rounded-2xl">
            <div className="flex h-9 items-center gap-1.5 px-4 md:h-11" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="ml-3 text-sm font-medium text-white/75">antoja.com.mx</span>
            </div>
            <div ref={frameRef} className="relative aspect-[4/3] overflow-hidden [container-type:size] md:aspect-[16/9]">
              {/* Served as is: the optimizer would shrink a capture this tall. */}
              <Image
                key={edition.id}
                src={`/antoja-web/${edition.id}-desk.webp`}
                alt={t(
                  `The whole antoja.com.mx page, ${labels[active]} edition`,
                  `La página completa de antoja.com.mx, edición ${labels[active]}`
                )}
                width={1200}
                height={edition.height}
                unoptimized
                className="page-tour h-auto w-full"
                style={{ animationPlayState: paused || !inView ? "paused" : "running" }}
              />
            </div>
          </div>
          <Image
            key={`${edition.id}-mob`}
            src={`/antoja-web/${edition.id}-mob.webp`}
            alt={t("The same page on a phone", "La misma página en el celular")}
            width={500}
            height={1082}
            sizes="(min-width: 768px) 17vw, 34vw"
            className="absolute -bottom-10 right-3 h-auto w-[27%] rounded-[1.1rem] border-4 border-noche shadow-[0_24px_50px_-12px_rgb(29_10_18/0.6)] md:-bottom-14 md:right-0 md:w-[17%] md:rounded-[1.75rem] md:border-[7px]"
          />
        </div>

        <ul className="reveal mt-24 grid gap-8 md:mt-32 md:grid-cols-3 md:gap-12">
          {details.map((item) => (
            <li key={item.title}>
              <h3 className="display text-3xl">{item.title}</h3>
              <p className="mt-3 text-pretty text-lg leading-snug">{item.desc}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 font-semibold">Next.js 16, React 19, TypeScript, Tailwind CSS 4</p>
      </div>
    </section>
  );
};

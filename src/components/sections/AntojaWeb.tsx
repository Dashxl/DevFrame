"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { LiveSite } from "@/components/ui/LiveSite";
import { useLang } from "@/lib/i18n";

const URL = "https://antoja.com.mx";

export const AntojaWeb = () => {
  const { t } = useLang();

  const seasons = [
    { src: "/antoja-web/todo-el-ano.webp", label: t("All year round", "Todo el año") },
    { src: "/antoja-web/navidad.webp", label: t("Christmas 2026", "Navidad 2026") },
    { src: "/antoja-web/ano-nuevo.webp", label: t("New Year 2027", "Año Nuevo 2027") },
  ];

  const details = [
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

        <div className="mt-12 flex gap-[1.6vw] md:mt-16">
          <LiveSite
            url={URL}
            host="antoja.com.mx"
            title={t("antoja.com.mx, live", "antoja.com.mx, en vivo")}
            layoutWidth={1280}
            className="hidden aspect-[1.5] min-w-0 flex-1 md:flex"
          />
          <LiveSite
            url={URL}
            host="antoja.com.mx"
            title={t("antoja.com.mx on a phone, live", "antoja.com.mx en el celular, en vivo")}
            layoutWidth={375}
            className="h-[78svh] w-full md:h-auto md:w-[22%]"
          />
        </div>

        <div className="mt-20 grid gap-x-12 gap-y-4 md:mt-28 md:grid-cols-[1fr_1.35fr] md:items-end">
          <h3 className="display text-4xl md:text-6xl">{t("It dresses for the season", "Se viste de temporada")}</h3>
          <p className="max-w-xl text-pretty text-lg leading-snug">
            {t(
              "Snow and string lights in December; papel picado, fireworks and a countdown for New Year.",
              "Nieve y luces en diciembre; papel picado, fuegos artificiales y cuenta regresiva para Año Nuevo."
            )}
          </p>
        </div>
        <ul className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-[1.6vw] md:overflow-visible md:px-0">
          {seasons.map((season) => (
            <li key={season.src} className="w-[80vw] shrink-0 snap-center md:w-auto">
              <Image
                src={season.src}
                alt={t(`antoja.com.mx, ${season.label} edition`, `antoja.com.mx, edición ${season.label}`)}
                width={1200}
                height={750}
                sizes="(min-width: 768px) 32vw, 80vw"
                className="h-auto w-full rounded-xl"
              />
              <p className="mt-3 font-semibold">{season.label}</p>
            </li>
          ))}
        </ul>

        <ul className="reveal mt-16 grid gap-8 md:mt-24 md:grid-cols-2 md:gap-12">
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

"use client";

import { ArrowUpRight } from "lucide-react";
import { BrandPhone } from "@/components/ui/BrandPhone";
import { LiveSite } from "@/components/ui/LiveSite";
import { useLang } from "@/lib/i18n";

const URL = "https://antoja.com.mx";

export const AntojaWeb = () => {
  const { t } = useLang();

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

        <div className="relative mt-12 md:mt-16 md:pr-[14%]">
          <LiveSite
            url={URL}
            host="antoja.com.mx"
            title={t("antoja.com.mx, live", "antoja.com.mx, en vivo")}
            className="h-[78svh] md:aspect-[1.5] md:h-auto"
          />
          {/* Only a drawing: on a real phone, the live frame above already shows the phone version. */}
          <div className="pointer-events-none absolute -bottom-[9%] right-[1.5%] hidden w-[20%] md:block">
            <BrandPhone
              label={t("Illustration: an Antoja courier rides out of a phone", "Ilustración: un repartidor de Antoja sale de un celular")}
              order={{ title: t("Your order is on its way", "Tu pedido va en camino"), detail: "El Fogón de Lupita" }}
              badge={{ big: "0%", small: t("commission", "comisión") }}
              tag={t("7 km around", "7 km a la redonda")}
            />
          </div>
        </div>

        <ul className="reveal mt-16 grid gap-8 md:mt-32 md:grid-cols-2 md:gap-12">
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

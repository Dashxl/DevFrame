"use client";

import Image from "next/image";
import { useLang } from "@/lib/i18n";

export const Civix = () => {
  const { t } = useLang();

  const phones = [
    {
      src: "/civix/civix-citizen-home-phone.webp",
      caption: t("Your neighborhood's risk, today", "El riesgo de tu colonia, hoy"),
      alt: t(
        "CiviX citizen app home showing the neighborhood risk index, the zone card and nearby reports with their risk",
        "Inicio de la app ciudadana de CiviX con el índice de riesgo de la colonia, la tarjeta de la zona y los reportes cercanos con su riesgo"
      ),
      className: "md:mt-28",
    },
    {
      src: "/civix/civix-citizen-map-phone.webp",
      caption: t("Heat map of the city", "Mapa de calor de la ciudad"),
      alt: t(
        "CiviX dark map of Tepic with reports as points on a risk heat map, zone indexes and category filters",
        "Mapa oscuro de CiviX de Tepic con los reportes como puntos sobre un mapa de calor de riesgo, índices por zona y filtros por categoría"
      ),
      className: "",
    },
    {
      src: "/civix/civix-citizen-report-phone.webp",
      caption: t("Automatic risk estimate", "Estimación automática de riesgo"),
      alt: t(
        "CiviX report confirmation screen with the automatic risk analysis showing the estimated level and its confidence",
        "Pantalla de confirmación de un reporte en CiviX con el análisis automático de riesgo, el nivel estimado y su confianza"
      ),
      className: "md:mt-28",
    },
  ];

  const highlights = [
    t(
      "A transparent urban risk index ranks reports by impact, not by date.",
      "Un índice de riesgo urbano transparente ordena los reportes por impacto, no por fecha."
    ),
    t(
      "Nearby duplicates are merged, and neighbors can add their support.",
      "Los reportes duplicados cercanos se unen y los vecinos pueden sumar su apoyo."
    ),
    t(
      "The city gets a heat map and a crisis simulator, live over Socket.IO and Web Push.",
      "El municipio tiene mapa de calor y simulador de crisis, en vivo con Socket.IO y Web Push."
    ),
  ];

  return (
    <section id="work" data-floor="work" className="overflow-x-clip bg-civix px-5 pb-20 pt-28 text-white md:px-[2.4vw] md:pb-28 md:pt-36">
      <div className="mx-auto max-w-[88rem]">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <h2 className="display-tall text-[clamp(6rem,27vw,24rem)] text-lima">CiviX</h2>
          <div className="max-w-xl lg:pb-4">
            <p className="text-pretty text-xl font-medium leading-snug md:text-2xl md:leading-snug">
              {t(
                "Turns citizen reports into a map of where the city is most at risk, so crews attend the most critical first and not just the latest.",
                "Convierte los reportes ciudadanos en un mapa de dónde corre más riesgo la ciudad, para que las cuadrillas atiendan primero lo más crítico y no lo último que llegó."
              )}
            </p>
            <p className="mt-6 text-pretty text-lg text-lima">
              {t(
                "Accredited to the national ExpoCiencias 2026 in Monterrey, after the Nayarit state fair.",
                "Acreditado al ExpoCiencias nacional 2026 en Monterrey, tras la feria estatal de Nayarit."
              )}
            </p>
          </div>
        </div>

        <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-auto md:mt-16 md:grid md:max-w-5xl md:grid-cols-3 md:gap-10 md:overflow-visible md:px-0">
          {phones.map((phone) => (
            <figure key={phone.src} className={`reveal w-[64vw] max-w-[17rem] shrink-0 snap-center md:w-auto md:max-w-none md:shrink ${phone.className}`}>
              <Image
                src={phone.src}
                alt={phone.alt}
                width={639}
                height={1248}
                sizes="(min-width: 768px) 28vw, 64vw"
                className="h-auto w-full"
              />
              <figcaption className="mt-1 text-center font-semibold">{phone.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="reveal mt-16 grid gap-8 md:mt-24 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <h3 className="display text-4xl text-lima md:text-5xl">
            {t("Tech lead and backend", "Líder técnico y backend")}
          </h3>
          <div>
            <ul className="grid gap-x-10 gap-y-5 text-lg leading-snug sm:grid-cols-3">
              {highlights.map((item) => (
                <li key={item} className="text-pretty">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 font-semibold text-white/75">
              Next.js, TypeScript, Express, Prisma, PostgreSQL, Leaflet, Socket.IO, PWA
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

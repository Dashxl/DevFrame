"use client";

import { useState } from "react";
import { CityPlane } from "@/components/ui/CityPlane";
import { PhoneDeck } from "@/components/ui/PhoneDeck";
import { useLang } from "@/lib/i18n";

export const Civix = () => {
  const { t } = useLang();
  const [front, setFront] = useState(0);

  const phones = [
    {
      src: "/civix/civix-citizen-map-phone.webp",
      caption: t("Heat map of the city", "Mapa de calor de la ciudad"),
      alt: t(
        "CiviX dark map of Tepic with reports as points on a risk heat map, zone indexes and category filters",
        "Mapa oscuro de CiviX de Tepic con los reportes como puntos sobre un mapa de calor de riesgo, índices por zona y filtros por categoría"
      ),
    },
    {
      src: "/civix/civix-citizen-report-phone.webp",
      caption: t("Automatic risk estimate", "Estimación automática de riesgo"),
      alt: t(
        "CiviX report confirmation screen with the automatic risk analysis showing the estimated level and its confidence",
        "Pantalla de confirmación de un reporte en CiviX con el análisis automático de riesgo, el nivel estimado y su confianza"
      ),
    },
    {
      src: "/civix/civix-citizen-home-phone.webp",
      caption: t("Your neighborhood's risk, today", "El riesgo de tu colonia, hoy"),
      alt: t(
        "CiviX citizen app home showing the neighborhood risk index, the zone card and nearby reports with their risk",
        "Inicio de la app ciudadana de CiviX con el índice de riesgo de la colonia, la tarjeta de la zona y los reportes cercanos con su riesgo"
      ),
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

        <div className="-mx-5 mt-6 md:-mx-[2.4vw] md:mt-4">
          <PhoneDeck
            layout="arc"
            backdrop={<CityPlane />}
            size={{ width: 639, height: 1248 }}
            hands={[phones]}
            active={0}
            front={front}
            onFront={setFront}
          />
        </div>

        <div className="reveal relative mt-10 grid gap-8 md:mt-12 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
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

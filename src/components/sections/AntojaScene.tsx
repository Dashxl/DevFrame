"use client";

import Image from "next/image";
import { useLang } from "@/lib/i18n";

// What the doors reveal: the three apps in front of the name.
export const AntojaScene = () => {
  const { t } = useLang();

  const phones = [
    {
      src: "/antoja/antoja-business-home.webp",
      alt: t("Antoja Negocios: today's sales for a restaurant", "Antoja Negocios: las ventas del día de un restaurante"),
      className: "z-0 h-[84%] -rotate-6 translate-x-[14%]",
    },
    {
      src: "/antoja/antoja-customer-home.webp",
      alt: t("Antoja: the customer app home screen", "Antoja: inicio de la app para clientes"),
      className: "z-10 h-full",
    },
    {
      src: "/antoja/antoja-courier-route.webp",
      alt: t("Antoja Repartidor: a delivery route on the map", "Antoja Repartidor: una ruta de entrega en el mapa"),
      className: "z-0 h-[84%] rotate-6 -translate-x-[14%]",
    },
  ];

  return (
    <section aria-label="Antoja" className="relative h-full overflow-hidden bg-chile text-white">
      <h2 className="display-tall absolute inset-x-0 top-[6.5rem] text-center text-[min(41vw,30svh)] text-maiz wide:top-[13svh] wide:text-[min(39vw,72svh)]">
        Antoja
      </h2>
      <p className="absolute inset-x-5 top-[calc(6.5rem+min(41vw,30svh)*0.95)] text-pretty text-center text-lg font-medium leading-snug wide:inset-x-auto wide:bottom-10 wide:left-[2.4vw] wide:top-auto wide:max-w-[17vw] wide:text-left wide:text-[clamp(1rem,1.4vw,1.5rem)]">
        {t(
          "Food delivery for a town the big apps don't reach.",
          "Comida a domicilio para un pueblo al que las apps grandes no llegan."
        )}
      </p>
      <p className="absolute bottom-10 right-[2.4vw] hidden max-w-[17vw] text-pretty text-right text-[clamp(1rem,1.4vw,1.5rem)] font-medium leading-snug wide:block">
        {t("One idea, three apps, a single codebase.", "Una idea, tres apps, un solo código.")}
      </p>
      <div
        className="absolute inset-x-0 -bottom-[6svh] flex h-[54svh] items-end justify-center wide:-bottom-[12svh] wide:h-[min(80svh,46vw)]"
        style={{ transform: "translateY(calc(var(--arrive, 0) * 16%))" }}
      >
        {phones.map((phone) => (
          <Image
            key={phone.src}
            src={phone.src}
            alt={phone.alt}
            width={582}
            height={1130}
            sizes="42svh"
            className={`relative w-auto max-w-none ${phone.className}`}
          />
        ))}
      </div>
    </section>
  );
};

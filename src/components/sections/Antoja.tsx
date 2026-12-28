"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const STORES = {
  business: {
    ios: "https://apps.apple.com/mx/app/antoja-negocios/id6805750124",
    android: "https://play.google.com/store/apps/details?id=mx.antoja.restaurante&hl=es_MX",
  },
  courier: {
    ios: "https://apps.apple.com/mx/app/antoja-repartidor/id6805754906",
    android: "https://play.google.com/store/apps/details?id=mx.antoja.repartidor&hl=es_MX",
  },
};

export const Antoja = () => {
  const { t } = useLang();
  const [active, setActive] = useState(0);

  const apps = [
    {
      name: "Antoja",
      audience: t("For whoever is hungry", "Para quien tiene hambre"),
      desc: t(
        "Find nearby restaurants, order, pay, and follow the courier on the map until they reach the door.",
        "Encuentra restaurantes cerca, pide, paga y sigue al repartidor en el mapa hasta que llega a la puerta."
      ),
      stores: null,
      screens: [
        {
          src: "/antoja/antoja-customer-home.webp",
          caption: t("What's nearby", "Lo que hay cerca"),
          alt: t(
            "Antoja customer app home screen with search, deals and nearby restaurants",
            "Pantalla de inicio de la app Antoja para clientes con búsqueda, ofertas y restaurantes cercanos"
          ),
        },
        {
          src: "/antoja/antoja-customer-tracking.webp",
          caption: t("Live tracking", "Seguimiento en vivo"),
          alt: t(
            "Antoja order tracking on a map with the delivery status and the pickup code",
            "Seguimiento de un pedido de Antoja en el mapa con su estado y el código de entrega"
          ),
        },
        {
          src: "/antoja/antoja-customer-orders.webp",
          caption: t("Order history", "Historial de pedidos"),
          alt: t(
            "Antoja list of in-progress orders with their status and total",
            "Lista de pedidos en curso de Antoja con su estado y total"
          ),
        },
      ],
    },
    {
      name: "Antoja Negocios",
      audience: t("For whoever cooks", "Para quien cocina"),
      desc: t(
        "Orders arrive as they happen, each one moves with a tap, and sales add up by hour, day and week.",
        "Los pedidos llegan al momento, cada uno avanza con un toque y las ventas se suman por hora, día y semana."
      ),
      stores: STORES.business,
      screens: [
        {
          src: "/antoja/antoja-business-home.webp",
          caption: t("Today's sales", "Ventas de hoy"),
          alt: t(
            "Antoja Negocios dashboard with today's sales, key figures and an hourly sales chart",
            "Panel de Antoja Negocios con las ventas de hoy, cifras clave y una gráfica de ventas por hora"
          ),
        },
        {
          src: "/antoja/antoja-business-orders.webp",
          caption: t("Incoming orders", "Pedidos entrantes"),
          alt: t(
            "Antoja Negocios orders list with status filters and a button to mark each order ready",
            "Lista de pedidos de Antoja Negocios con filtros por estado y un botón para marcar cada pedido como listo"
          ),
        },
        {
          src: "/antoja/antoja-business-reports.webp",
          caption: t("Weekly report", "Reporte semanal"),
          alt: t(
            "Antoja Negocios weekly report with income, a daily bar chart and the amount owed",
            "Reporte semanal de Antoja Negocios con ingresos, una gráfica diaria de barras y el saldo a pagar"
          ),
        },
      ],
    },
    {
      name: "Antoja Repartidor",
      audience: t("For whoever delivers", "Para quien reparte"),
      desc: t(
        "A clear route with the customer's details, and what every week of deliveries is worth.",
        "Una ruta clara con los datos del cliente, y cuánto deja cada semana de entregas."
      ),
      stores: STORES.courier,
      screens: [
        {
          src: "/antoja/antoja-courier-route.webp",
          caption: t("Route in hand", "Ruta en mano"),
          alt: t(
            "Antoja Repartidor delivery route on a map with the customer's details",
            "Ruta de entrega de Antoja Repartidor en un mapa con los datos del cliente"
          ),
        },
        {
          src: "/antoja/antoja-courier-earnings.webp",
          caption: t("Weekly earnings", "Ganancias por semana"),
          alt: t(
            "Antoja Repartidor earnings screen with the weekly total and a daily chart",
            "Pantalla de ganancias de Antoja Repartidor con el total semanal y una gráfica diaria"
          ),
        },
        {
          src: "/antoja/antoja-courier-profile.webp",
          caption: t("Profile and rating", "Perfil y calificación"),
          alt: t(
            "Antoja Repartidor profile with deliveries, rating, vehicle and balance",
            "Perfil de Antoja Repartidor con entregas, calificación, vehículo y saldo"
          ),
        },
      ],
    },
  ];

  const work = [
    t("I had the idea and lead the project from start to finish.", "Tuve la idea y lidero el proyecto de principio a fin."),
    t("I designed the interface and experience of all three apps.", "Diseñé la interfaz y la experiencia de las tres apps."),
    t("I built online payments with Mercado Pago.", "Construí los pagos en línea con Mercado Pago."),
    t(
      "I integrated Google's APIs and Firebase push notifications.",
      "Integré las APIs de Google y las notificaciones push de Firebase."
    ),
  ];

  const app = apps[active];

  return (
    <section aria-label={t("The three Antoja apps", "Las tres apps de Antoja")} className="bg-chile px-5 pb-20 pt-16 text-white md:px-[2.4vw] md:pb-28 md:pt-24">
      <div className="mx-auto max-w-[88rem]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="lg:self-center">
            <div role="tablist" aria-label={t("Antoja apps", "Apps de Antoja")} className="flex flex-col items-start gap-1">
              {apps.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  id={`antoja-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="antoja-panel"
                  onClick={() => setActive(i)}
                  className={cn(
                    "display py-1 text-left text-[clamp(2.4rem,5.4vw,5.25rem)] transition-colors duration-300",
                    i === active ? "text-maiz" : "text-white/65 hover:text-white"
                  )}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div key={active} className="rise-in mt-8 max-w-md">
              <p className="text-xl font-bold">{app.audience}</p>
              <p className="mt-2 text-lg leading-relaxed">{app.desc}</p>
              {/* Same height with or without links, so changing tabs moves nothing. */}
              <div className="mt-5 flex min-h-8 flex-wrap items-center gap-x-6 gap-y-2 font-semibold">
                {app.stores ? (
                  <>
                    <a href={app.stores.android} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
                      Google Play <ArrowUpRight size={16} aria-hidden />
                    </a>
                    <a href={app.stores.ios} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
                      App Store <ArrowUpRight size={16} aria-hidden />
                    </a>
                  </>
                ) : (
                  <p>{t("Coming soon to the App Store and Google Play", "Muy pronto en App Store y Google Play")}</p>
                )}
              </div>
            </div>
          </div>

          <div
            id="antoja-panel"
            role="tabpanel"
            aria-labelledby={`antoja-tab-${active}`}
            tabIndex={0}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
          >
            {app.screens.map((screen, i) => (
              <figure
                key={screen.src}
                className="rise-in w-[64vw] max-w-[17rem] shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={582}
                  height={1130}
                  sizes="(min-width: 1024px) 19vw, (min-width: 768px) 30vw, 64vw"
                  className="h-auto w-full"
                />
                <figcaption className="mt-3 text-center font-semibold">{screen.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="reveal mt-16 grid gap-8 md:mt-24 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <h3 className="display text-4xl md:text-5xl">{t("What I did", "Lo que hice")}</h3>
          <div>
            <ul className="grid gap-x-10 gap-y-5 text-lg leading-snug sm:grid-cols-2">
              {work.map((item) => (
                <li key={item} className="text-pretty">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 font-semibold text-white/85">
              Flutter, Dart, Node.js, PostgreSQL, Socket.IO, Firebase, Mercado Pago, Google Maps
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

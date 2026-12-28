"use client";

import { CurvedTicker } from "@/components/ui/CurvedTicker";
import { useLang } from "@/lib/i18n";

// The tools I use every day, as the phrase that runs along the curved ribbon.
const tickerMessage = "FLUTTER · NEXT.JS · NODE.JS";

export const Tools = () => {
  const { t } = useLang();

  const areas = [
    {
      name: t("Mobile", "Móvil"),
      desc: t("One codebase, several apps, one for each kind of user.", "Un solo código, varias apps, una para cada tipo de usuario."),
      items: ["Flutter", "Dart", "Kotlin"],
    },
    {
      name: "Web",
      desc: t("Web applications and landing pages that load fast on any screen.", "Aplicaciones web y landing pages que cargan rápido en cualquier pantalla."),
      items: ["TypeScript", "JavaScript", "React", "Next.js", "Angular", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Bootstrap"],
    },
    {
      name: t("Backend and data", "Backend y datos"),
      desc: t("APIs, relational models and system design meant to scale.", "APIs, modelos relacionales y diseño de sistemas pensados para crecer."),
      items: ["Node.js", "Express", "PHP", "Laravel", "PostgreSQL", "MySQL", "Prisma"],
    },
    {
      name: t("Integrations", "Integraciones"),
      desc: t("Payments, maps and push notifications.", "Pagos, mapas y notificaciones push."),
      items: ["Mercado Pago", "Firebase", "Google APIs"],
    },
    {
      name: t("Design and delivery", "Diseño y despliegue"),
      desc: t("From the first screen in Figma to production in the cloud.", "De la primera pantalla en Figma a producción en la nube."),
      items: ["Figma", "Vercel", "Google Cloud"],
    },
  ];

  const strengths = [
    {
      name: t("I lead", "Lidero"),
      desc: t(
        "Antoja from the first idea, and CiviX as technical lead.",
        "Antoja desde la primera idea y CiviX como líder técnico."
      ),
    },
    {
      name: t("I finish", "Termino"),
      desc: t(
        "I take a feature from the database to the screen and stay with it until it ships.",
        "Llevo cada función de la base de datos a la pantalla y la acompaño hasta que sale a producción."
      ),
    },
    {
      name: t("I start with the user", "Empiezo por el usuario"),
      desc: t(
        "The problem first, then the interface, and the code after that.",
        "Primero el problema, luego la interfaz y después el código."
      ),
    },
    {
      name: t("I deliver under pressure", "Entrego bajo presión"),
      desc: t(
        "A hackathon build, and a state fair that led to a national stage.",
        "Un proyecto de hackathon y una feria estatal que llevó a una etapa nacional."
      ),
    },
  ];

  return (
    <section id="tools" data-floor="tools" className="overflow-x-clip px-5 pb-20 pt-28 md:px-[2.4vw] md:pb-28 md:pt-36">
      <div className="mx-auto max-w-[88rem]">
        <h2 className="display-tall max-w-[12ch] text-[clamp(3.8rem,11.5vw,10.5rem)]">
          {t("What I build with", "Con qué lo hago")}
        </h2>

        <dl className="mt-14 space-y-12 md:mt-20 md:space-y-16">
          {areas.map((area) => (
            <div key={area.name} className="reveal grid gap-4 lg:grid-cols-[1fr_2.6fr] lg:gap-16">
              <dt>
                <span className="text-xl font-bold">{area.name}</span>
                <span className="mt-1 block max-w-xs text-pretty text-muted-foreground">{area.desc}</span>
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-x-[0.55em] gap-y-1 text-[clamp(1.9rem,4.2vw,3.9rem)]">
                  {area.items.map((item) => (
                    <li key={item} className="display transition-colors duration-200 hover:text-accent">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative left-1/2 mt-16 w-screen -translate-x-1/2 md:mt-20">
        <CurvedTicker
          message={tickerMessage}
          label={t("My daily tools: Flutter, Next.js and Node.js", "Mis herramientas de todos los días: Flutter, Next.js y Node.js")}
        />
      </div>

      <ul className="reveal mx-auto mt-14 grid max-w-[88rem] gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {strengths.map((item) => (
          <li key={item.name}>
            <h3 className="display text-3xl">{item.name}</h3>
            <p className="mt-3 text-pretty text-lg leading-snug text-muted-foreground">{item.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

"use client";

import { useLang } from "@/lib/i18n";

export const Experience = () => {
  const { t } = useLang();

  const entries = [
    {
      place: "Honda Avante",
      when: t("May to August 2025, Tepic", "Mayo a agosto de 2025, Tepic"),
      what: t("Internship, Development department", "Prácticas profesionales, departamento de Desarrollo"),
      desc: t(
        "On my own, I built a human resources system that brings employees and positions into one place, links training courses to each person and tracks hires, leaves, absences and vacations. PHP, Laravel, MySQL and Tailwind CSS.",
        "Construí yo solo un sistema de recursos humanos que reúne empleados y puestos en un solo lugar, vincula los cursos de capacitación a cada persona y lleva altas, bajas, ausencias y vacaciones. PHP, Laravel, MySQL y Tailwind CSS."
      ),
    },
    {
      place: "Universidad Tecnológica de la Costa",
      when: t("Expected April 2027", "Término previsto: abril de 2027"),
      what: t("Software Development and Management Engineering", "Ingeniería en Desarrollo y Gestión de Software"),
      desc: t(
        "I already hold its two-year technical degree (TSU) in Information Technologies, Multiplatform Software Development.",
        "Ya concluí ahí el TSU en Tecnologías de la Información, área Desarrollo de Software Multiplataforma."
      ),
    },
  ];

  return (
    <section id="experience" data-floor="experience" className="bg-surface px-5 pb-20 pt-28 md:px-[2.4vw] md:pb-28 md:pt-36">
      <div className="mx-auto max-w-[88rem]">
        <h2 className="sr-only">{t("Experience and education", "Experiencia y educación")}</h2>
        <div className="space-y-20 md:space-y-28">
          {entries.map((entry) => (
            <article key={entry.place} className="reveal grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
              <h3 className="display-tall text-[clamp(4rem,11.5vw,10.5rem)]">{entry.place}</h3>
              <div className="max-w-xl lg:self-end">
                <p className="text-xl font-bold leading-snug md:text-2xl">{entry.what}</p>
                <p className="mt-1 text-lg text-accent">{entry.when}</p>
                <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">{entry.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

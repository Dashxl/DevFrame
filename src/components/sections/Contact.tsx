"use client";

import { Github, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { Gengar } from "@/components/ui/Gengar";
import { useLang } from "@/lib/i18n";

const EMAIL = "sandro.ramirez.1102@gmail.com";

const channels = [
  { name: "WhatsApp", href: "https://wa.me/523231025480", Icon: MessageCircle },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/dscp-sandro-ramirez/", Icon: Linkedin },
  { name: "GitHub", href: "https://github.com/Dashxl", Icon: Github },
  { name: "Instagram", href: "https://www.instagram.com/dash._.xl/", Icon: Instagram },
];

// The ground floor: closed doors, with Gengar waiting in front of them.
export const Contact = () => {
  const { t } = useLang();

  return (
    <footer id="contact" data-floor="contact" className="relative isolate overflow-hidden bg-steel-950 px-5 pb-8 pt-28 text-white md:px-[2.4vw] md:pt-36">
      <div aria-hidden className="absolute inset-0 -z-10 flex">
        <div className="steel-door steel-door-left h-full w-1/2 opacity-80" />
        <div className="steel-door steel-door-right h-full w-1/2 opacity-80" />
      </div>
      <div className="mx-auto max-w-[88rem]">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <h2 className="display-tall text-[clamp(4.5rem,17vw,16rem)]">
              {t("Let's talk", "Hablemos")}
            </h2>
            <p className="mt-8 max-w-xl text-pretty text-xl leading-snug md:text-2xl md:leading-snug">
              {t(
                "I'm looking for a team where I can build web and mobile products end to end. If you have a role or a project in mind, write to me.",
                "Busco un equipo donde pueda construir productos web y móviles de principio a fin. Si tienes un puesto o un proyecto en mente, escríbeme."
              )}
            </p>
          </div>
          <Gengar />
        </div>

        <a
          href={`mailto:${EMAIL}`}
          className="display link-underline mt-14 inline-block text-[clamp(1.45rem,5.6vw,5rem)] leading-tight text-cyan md:mt-20"
        >
          {EMAIL}
        </a>

        <ul className="mt-10 flex flex-wrap gap-3">
          {channels.map(({ name, href, Icon }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white/10 px-5 font-semibold ring-1 ring-white/15 transition-colors hover:bg-white hover:text-steel-950"
              >
                <Icon size={18} aria-hidden /> {name}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-20 text-sm text-steel-300">© 2026 Sandro Ramírez</p>
      </div>
    </footer>
  );
};

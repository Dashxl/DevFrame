"use client";

import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { CodeWipe } from "@/components/ui/CodeWipe";
import { DecodeText } from "@/components/ui/DecodeText";
import { Tilt } from "@/components/ui/Tilt";
import { useLang } from "@/lib/i18n";

// A made-up example of what the tool does to a file.
const before = [
  { code: "function getUsr($id)" },
  { code: "{" },
  { code: "  // TODO: fix this later" },
  { code: '  $q = "SELECT * FROM users' },
  { code: '        WHERE id = " . $id;', tone: "bad" as const },
  { code: "  $r = mysql_query($q);" },
  { code: "  $u = mysql_fetch_object($r);" },
  { code: "  if ($u) { return $u; }" },
  { code: "  else { return null; }" },
  { code: "}" },
];
const after = [
  { code: "/** Finds a user by their id. */", tone: "good" as const },
  { code: "function findUser(PDO $db, int $id): ?User" },
  { code: "{" },
  { code: "  $query = $db->prepare(" },
  { code: "    'SELECT * FROM users WHERE id = ?'", tone: "good" as const },
  { code: "  );" },
  { code: "  $query->execute([$id]);" },
  { code: "  return $query->fetchObject(User::class)" },
  { code: "    ?: null;" },
  { code: "}" },
];

export const Cipher = () => {
  const { t } = useLang();

  return (
    <section id="cipher" data-floor="cipher" className="px-5 pb-20 pt-28 md:px-[2.4vw] md:pb-28 md:pt-36">
      <div className="mx-auto grid max-w-[88rem] gap-12 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-20">
        <div>
          <h2 className="display-tall text-[clamp(5rem,14vw,12rem)] text-accent">
            <DecodeText>Cipher</DecodeText>{" "}
            <span className="lg:block">
              <DecodeText>AI</DecodeText>
            </span>
          </h2>
          <p className="mt-8 max-w-lg text-pretty text-xl font-medium leading-snug md:text-2xl md:leading-snug">
            {t(
              "Hand it old code and it gives you back documentation, security findings and a cleaner version, using Gemini 3's structured reasoning.",
              "Le das código viejo y te devuelve documentación, hallazgos de seguridad y una versión más limpia, con el razonamiento estructurado de Gemini 3."
            )}
          </p>
          <p className="mt-5 text-lg text-muted-foreground">
            {t("I built it for the Gemini 3 Hackathon.", "Lo hice para el Gemini 3 Hackathon.")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
            <a
              href="https://cipherai-app.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-accent-foreground transition-opacity hover:opacity-85"
            >
              {t("Try it", "Probarlo")}
              <ArrowUpRight size={18} aria-hidden />
            </a>
            <a
              href="https://github.com/Dashxl/Cipher-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-2"
            >
              <Github size={18} aria-hidden /> {t("Read the code", "Ver el código")}
            </a>
          </div>
          <p className="mt-10 font-semibold text-muted-foreground">Next.js, TypeScript, Tailwind CSS, Gemini 3, Redis</p>
        </div>

        <Tilt>
          <div className="tilt-back overflow-hidden rounded-xl border border-border bg-surface shadow-[0_30px_70px_-30px_rgb(16_21_30/0.5)] md:rounded-2xl">
            <div className="flex h-9 items-center gap-1.5 px-4 md:h-11" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="ml-3 text-sm font-medium text-muted-foreground">cipherai-app.vercel.app</span>
            </div>
            {(["light", "dark"] as const).map((theme) => (
              <Image
                key={theme}
                src={`/cipher/cipher-upload-${theme}.webp`}
                alt={t(
                  "Cipher AI upload screen to analyze a ZIP file or a public GitHub repository",
                  "Pantalla de Cipher AI para subir un ZIP o analizar un repositorio público de GitHub"
                )}
                width={1600}
                height={1000}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className={theme === "light" ? "h-auto w-full dark:hidden" : "hidden h-auto w-full dark:block"}
              />
            ))}
          </div>
          <CodeWipe
            before={before}
            after={after}
            labels={{
              before: t("Before: SQL injection", "Antes: inyección SQL"),
              after: t("After", "Después"),
              group: t("Example: code before and after", "Ejemplo: código antes y después"),
            }}
            className="tilt-front relative -mt-[22%] ml-auto w-[96%] shadow-[0_30px_60px_-16px_rgb(16_21_30/0.7)] md:-mt-[30%] md:w-[74%] lg:-ml-[9%] lg:mr-auto lg:w-[72%]"
          />
        </Tilt>
      </div>
    </section>
  );
};

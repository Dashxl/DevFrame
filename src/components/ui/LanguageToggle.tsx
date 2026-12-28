"use client";

import { cn } from "@/lib/utils";
import { useLang, type Lang } from "@/lib/i18n";

const options: { code: Lang; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
];

export const LanguageToggle = () => {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t("Language", "Idioma")}
      className="flex h-9 items-center rounded-full p-0.5 text-xs font-bold ring-1 ring-white/20"
    >
      {options.map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          aria-pressed={lang === option.code}
          aria-label={option.name}
          onClick={() => setLang(option.code)}
          className={cn(
            "h-full rounded-full px-2.5 transition-colors",
            lang === option.code
              ? "bg-white text-steel-950"
              : "text-white/80 hover:text-white"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

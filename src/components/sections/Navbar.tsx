"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Menu, X } from "lucide-react";
import { RollingText } from "@/components/ui/RollingText";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { floors, type FloorId } from "@/lib/floors";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// How far down the screen a section has to be to count as the current floor.
const ARRIVAL_LINE = 0.45;

const navFloors = floors.filter((floor) => floor.nav);

export const Navbar = () => {
  const { t } = useLang();
  const [current, setCurrent] = useState(0);
  const [goingUp, setGoingUp] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    let lastIndex = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * ARRIVAL_LINE;
      let index = 0;
      document.querySelectorAll<HTMLElement>("[data-floor]").forEach((section) => {
        if (section.getBoundingClientRect().top > line) return;
        const found = floors.findIndex((floor) => floor.id === (section.dataset.floor as FloorId));
        index = Math.max(index, found);
      });
      if (index === lastIndex) return;
      setGoingUp(index < lastIndex);
      setCurrent(index);
      lastIndex = index;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const floor = floors[current];
  const Arrow = goingUp ? ChevronUp : ChevronDown;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:pt-4">
      <nav
        aria-label={t("Main", "Principal")}
        className="mx-auto max-w-[68rem] rounded-[1.75rem] bg-steel-950/90 text-white shadow-[0_8px_30px_rgb(0_0_0/0.25)] ring-1 ring-white/12 backdrop-blur-md"
      >
        <div className="flex h-14 items-center gap-3 pl-2 pr-2">
          {/* The elevator display. It doubles as the way back to the top. */}
          <a
            href="#top"
            onClick={() => setOpen(false)}
            aria-label={t("Back to the top", "Volver al inicio")}
            className="flex h-10 min-w-0 items-center gap-2.5 rounded-full bg-black pl-3 pr-4 ring-1 ring-white/10"
          >
            <Arrow size={16} strokeWidth={3} aria-hidden className="shrink-0 text-violet" />
            <span
              key={floor.id}
              className="flex min-w-0 items-baseline gap-2 overflow-hidden"
              style={{ "--from": goingUp ? "-100%" : "100%" } as React.CSSProperties}
            >
              <span className="floor-in display text-2xl leading-10 text-cyan">{t(floor.number.en, floor.number.es)}</span>
              <span className="floor-in truncate text-sm font-semibold">{t(floor.name.en, floor.name.es)}</span>
            </span>
          </a>

          <ul className="ml-auto hidden items-center gap-5 lg:flex">
            {navFloors.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={item.id === floor.id ? "location" : undefined}
                  className={cn(
                    "group/roll block text-sm font-medium transition-colors",
                    item.id === floor.id ? "text-cyan" : "text-white/80 hover:text-white"
                  )}
                >
                  <RollingText>{t(item.nav!.en, item.nav!.es)}</RollingText>
                </a>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-3">
            <LanguageToggle />
            <ThemeToggle className="hidden sm:grid" />
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full bg-white text-steel-950 lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? t("Close menu", "Cerrar menú") : t("Open menu", "Abrir menú")}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </div>

        {/* On small screens the menu is the button panel of the elevator. */}
        {open && (
          <div id="mobile-menu" className="max-h-[calc(100svh-6rem)] overflow-y-auto px-3 pb-4 pt-1 lg:hidden">
          <ul>
            {navFloors.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-4 rounded-2xl p-2 active:bg-white/10"
                >
                  <span
                    className={cn(
                      "display grid h-12 w-12 shrink-0 place-items-center rounded-full text-2xl ring-2",
                      item.id === floor.id ? "text-cyan ring-cyan" : "text-white ring-white/25"
                    )}
                  >
                    {t(item.number.en, item.number.es)}
                  </span>
                  <span className="display text-3xl">{t(item.name.en, item.name.es)}</span>
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle className="ml-3.5 mt-3 sm:hidden" />
          </div>
        )}
      </nav>
    </header>
  );
};

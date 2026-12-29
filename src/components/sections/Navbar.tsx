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
    // Where each section starts, measured only when the page changes size, so scrolling never has to ask.
    let starts: { index: number; top: number }[] = [];
    const update = () => {
      raf = 0;
      const line = window.scrollY + window.innerHeight * ARRIVAL_LINE;
      const index = starts.reduce((found, start) => (start.top <= line ? Math.max(found, start.index) : found), 0);
      if (index === lastIndex) return;
      setGoingUp(index < lastIndex);
      setCurrent(index);
      lastIndex = index;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const measure = () => {
      starts = [...document.querySelectorAll<HTMLElement>("[data-floor]")].map((section) => ({
        index: floors.findIndex((floor) => floor.id === (section.dataset.floor as FloorId)),
        top: section.getBoundingClientRect().top + window.scrollY,
      }));
      schedule();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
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
        className="mx-auto max-w-[68rem] rounded-[1.75rem] bg-steel-950/95 text-white lg:bg-steel-950/90 shadow-[0_8px_30px_rgb(0_0_0/0.25)] ring-1 ring-white/12 lg:backdrop-blur-md"
      >
        <div className="flex h-14 items-center gap-3 pl-2 pr-2">
          {/* The elevator display: which section this is, and the way it is moving. It doubles as the way back to the top. */}
          <a
            href="#top"
            onClick={() => setOpen(false)}
            aria-label={t("Back to the top", "Volver al inicio")}
            className="flex h-10 min-w-0 items-center gap-2.5 rounded-full bg-black pl-3 pr-4 ring-1 ring-white/10"
          >
            <Arrow size={16} strokeWidth={3} aria-hidden className="shrink-0 text-violet" />
            <span
              key={floor.id}
              className="flex min-w-0 overflow-hidden"
              style={{ "--from": goingUp ? "-100%" : "100%" } as React.CSSProperties}
            >
              <span className="floor-in truncate font-semibold leading-10">{t(floor.name.en, floor.name.es)}</span>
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

                {open && (
          <div id="mobile-menu" className="max-h-[calc(100svh-6rem)] overflow-y-auto px-3 pb-4 pt-1 lg:hidden">
          <ul>
            {navFloors.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={item.id === floor.id ? "location" : undefined}
                  className={cn(
                    "display block rounded-2xl px-3 py-2.5 text-4xl active:bg-white/10",
                    item.id === floor.id && "text-cyan"
                  )}
                >
                  {t(item.name.en, item.name.es)}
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

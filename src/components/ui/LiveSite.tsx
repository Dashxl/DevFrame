"use client";

import { useEffect, useRef, useState } from "react";
import { MousePointerClick, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Props = {
  url: string;
  host: string;
  title: string;
  className?: string;
};

// Width the site is laid out at, given the width of the frame. On a phone it is the frame's own, so the site shows its
// phone version at full size; on larger screens it is a tablet's or a laptop's, scaled down to fit.
const layoutWidthFor = (width: number) => (width < 600 ? width : width < 900 ? 1024 : 1280);

// The real site, running inside a frame. Until someone asks to use it, the frame lets the scroll through, so it never
// traps the page; it lets go again when the mouse leaves or with the button in its bar.
export const LiveSite = ({ url, host, title, className }: Props) => {
  const { t } = useLang();
  const screenRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [using, setUsing] = useState(false);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    const screen = screenRef.current;
    if (!screen) return;
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    const nearby = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        nearby.disconnect();
      },
      { rootMargin: "600px 0px" }
    );
    resize.observe(screen);
    nearby.observe(screen);
    return () => {
      resize.disconnect();
      nearby.disconnect();
    };
  }, []);

  // Following a link to a section inside the site also scrolls this page, to bring that section to the top. While the
  // site is in use, "the top" sits below the navbar and the frame's own bar, so both stay in view.
  useEffect(() => {
    if (!using) return;
    const root = document.documentElement;
    root.style.scrollPaddingTop = "9.5rem";
    return () => {
      root.style.scrollPaddingTop = "";
    };
  }, [using]);

  const enter = () => {
    setUsing(true);
    requestAnimationFrame(() => iframeRef.current?.focus({ preventScroll: true }));
  };

  const scale = size ? Math.min(1, size.width / layoutWidthFor(size.width)) : 1;

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl bg-noche text-white shadow-[0_30px_70px_-20px_rgb(29_10_18/0.55)]",
        className
      )}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setUsing(false);
      }}
    >
      <div className="flex h-11 shrink-0 items-center justify-between gap-3 pl-4 pr-1.5 text-sm">
        <span className="truncate font-medium text-white/80">{host}</span>
        <button
          type="button"
          aria-pressed={using}
          onClick={() => (using ? setUsing(false) : enter())}
          className={cn(
            "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 font-semibold transition-colors",
            using ? "bg-white/15 hover:bg-white/25" : "bg-maiz text-noche hover:bg-white"
          )}
        >
          {using ? <X size={15} aria-hidden /> : <MousePointerClick size={15} aria-hidden />}
          {using ? t("Exit", "Salir") : t("Use the page", "Usar la página")}
        </button>
      </div>
      <div ref={screenRef} className="relative min-h-0 flex-1 overflow-hidden">
        <p className="absolute inset-0 grid place-items-center px-4 text-center font-medium text-white/75">
          {t(`Loading ${host}`, `Cargando ${host}`)}
        </p>
        {near && size && (
          <iframe
            ref={iframeRef}
            src={url}
            title={title}
            inert={!using}
            // Everything the site needs, except taking the visitor away from this page.
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            onLoad={() => setLoaded(true)}
            className={cn("absolute left-0 top-0 max-w-none origin-top-left border-0 transition-opacity duration-500", !loaded && "opacity-0")}
            style={{ width: size.width / scale, height: size.height / scale, transform: `scale(${scale})` }}
          />
        )}
        {/* Clicking anywhere on the page works too; the button above is the one for keyboards and screen readers. */}
        {!using && <div aria-hidden onClick={enter} className="absolute inset-0 cursor-pointer" />}
      </div>
    </div>
  );
};

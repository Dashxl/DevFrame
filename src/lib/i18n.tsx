"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";

export type Lang = "en" | "es";

const STORAGE_KEY = "lang";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Picks the English or Spanish copy for the active language. */
  t: <T>(en: T, es: T) => T;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: (en) => en,
});

// The choice made in this visit, for when storage is blocked. Undefined until the visitor picks one.
let chosen: Lang | undefined;
const listeners = new Set<() => void>();

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
};
const readLang = (): Lang => {
  if (chosen) return chosen;
  try {
    if (localStorage.getItem(STORAGE_KEY) === "es") return "es";
  } catch {}
  return "en";
};

// English is always the default; a saved choice is applied right after hydration so the markup matches the server.
export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    chosen = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    listeners.forEach((notify) => notify());
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: (en, es) => (lang === "es" ? es : en) }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLang = () => useContext(LanguageContext);

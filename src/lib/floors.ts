// The page is an elevator ride: every section is a floor. The navbar display shows the current one.
export type FloorId = "top" | "antoja" | "antoja-web" | "work" | "cipher" | "experience" | "tools" | "contact";

export type Floor = {
  id: FloorId;
  name: { en: string; es: string };
  /** Shown as a link in the navbar. */
  nav?: { en: string; es: string };
};

const same = (value: string) => ({ en: value, es: value });

export const floors: Floor[] = [
  { id: "top", name: { en: "Home", es: "Inicio" } },
  { id: "antoja", name: same("Antoja"), nav: same("Antoja") },
  { id: "antoja-web", name: same("antoja.com.mx"), nav: same("Landing") },
  { id: "work", name: same("CiviX"), nav: same("CiviX") },
  { id: "cipher", name: same("Cipher AI"), nav: same("Cipher AI") },
  {
    id: "experience",
    name: { en: "Experience", es: "Experiencia" },
    nav: { en: "Experience", es: "Experiencia" },
  },
  { id: "tools", name: { en: "Tools", es: "Herramientas" }, nav: { en: "Tools", es: "Herramientas" } },
  { id: "contact", name: { en: "Contact", es: "Contacto" }, nav: { en: "Contact", es: "Contacto" } },
];

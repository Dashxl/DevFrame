// The page is an elevator ride: every section is a floor. The navbar display shows the current one.
export type FloorId = "top" | "antoja" | "antoja-web" | "work" | "cipher" | "experience" | "tools" | "contact";

export type Floor = {
  id: FloorId;
  number: { en: string; es: string };
  name: { en: string; es: string };
  /** Shown as a link in the navbar. */
  nav?: { en: string; es: string };
};

const same = (value: string) => ({ en: value, es: value });

export const floors: Floor[] = [
  { id: "top", number: same("7"), name: { en: "Home", es: "Inicio" } },
  { id: "antoja", number: same("6"), name: same("Antoja"), nav: same("Antoja") },
  { id: "antoja-web", number: same("5"), name: same("antoja.com.mx"), nav: same("Landing") },
  { id: "work", number: same("4"), name: same("CiviX"), nav: same("CiviX") },
  { id: "cipher", number: same("3"), name: same("Cipher AI"), nav: same("Cipher AI") },
  {
    id: "experience",
    number: same("2"),
    name: { en: "Experience", es: "Experiencia" },
    nav: { en: "Experience", es: "Experiencia" },
  },
  { id: "tools", number: same("1"), name: { en: "Tools", es: "Herramientas" }, nav: { en: "Tools", es: "Herramientas" } },
  { id: "contact", number: { en: "L", es: "PB" }, name: { en: "Contact", es: "Contacto" }, nav: { en: "Contact", es: "Contacto" } },
];

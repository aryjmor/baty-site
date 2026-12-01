import { href } from "@/i18n/config";

/** Commercial hierarchy (audit 1.12.2026): approach → services → analysis → territory, plus one primary CTA. */
export const mainNav = [
  { label: "Notre approche", href: href("concept") },
  { label: "Nos services", href: href("services") },
  { label: "Analyser un bien", href: href("analysis") },
  { label: "Explorer Genève", href: href("geneva") },
];
/** Secondary links shown in the full-screen menu only. */
export const menuExtra = [
  { label: "La collection", href: href("collection") },
  { label: "Notre méthode", href: href("method") },
  { label: "Journal", href: href("journal") },
  { label: "À propos", href: href("about") },
  { label: "Contact", href: href("contact") },
];

export const footerNav = {
  services: [
    { label: "Nos services", href: href("services") },
    { label: "BATY Advisory", href: href("advisory") },
    { label: "BATY Intelligence", href: href("intelligence") },
    { label: "BATY Collection", href: href("collection") },
    { label: "Démarrer ma recherche", href: href("match") },
  ],
  explore: [
    { label: "Notre approche", href: href("concept") },
    { label: "Méthode & Living Score", href: href("method") },
    { label: "Vivre autour de Genève", href: href("geneva") },
    { label: "Journal", href: href("journal") },
  ],
  company: [
    { label: "À propos", href: href("about") },
    { label: "Contact", href: href("contact") },
    { label: "Confidentialité", href: href("privacy") },
    { label: "Mentions légales", href: href("legal") },
  ],
};

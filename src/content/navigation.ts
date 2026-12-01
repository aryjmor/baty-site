import { href } from "@/i18n/config";

export const mainNav = [
  { label: "Le concept", href: href("concept") },
  { label: "Analyser une adresse", href: href("analysis") },
  { label: "La collection", href: href("collection") },
  { label: "Notre méthode", href: href("method") },
  { label: "À propos", href: href("about") },
];

export const footerNav = {
  services: [
    { label: "BATY Advisory", href: href("advisory") },
    { label: "BATY Intelligence", href: href("intelligence") },
    { label: "BATY Collection", href: href("collection") },
    { label: "Trouver mon lieu de vie", href: href("match") },
  ],
  explore: [
    { label: "Le concept", href: href("concept") },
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

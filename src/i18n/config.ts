/**
 * Localisation architecture.
 * - `locales`: every language the architecture supports.
 * - `publishedLocales`: languages whose content is complete and may be indexed.
 *   EN and DE are wired end to end (routes, hreflang, switcher) but stay unpublished
 *   until their copy is professionally translated — see docs/LOCALISATION.md.
 */
export const locales = ["fr", "en", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";
export const publishedLocales: readonly Locale[] = ["fr"];

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const isPublished = (l: Locale) => publishedLocales.includes(l);

/** Localised slugs. Keys are stable route identifiers. */
export const routes = {
  home: { fr: "", en: "", de: "" },
  concept: { fr: "concept", en: "concept", de: "konzept" },
  services: { fr: "services", en: "services", de: "leistungen" },
  sampleReport: { fr: "exemple-rapport", en: "sample-report", de: "beispielbericht" },
  analysis: { fr: "analyse-adresse", en: "address-analysis", de: "adressanalyse" },
  match: { fr: "recherche-immobiliere", en: "property-search", de: "immobiliensuche" },
  collection: { fr: "collection", en: "collection", de: "kollektion" },
  method: { fr: "methode", en: "method", de: "methode" },
  intelligence: { fr: "intelligence", en: "intelligence", de: "intelligence" },
  advisory: { fr: "advisory", en: "advisory", de: "advisory" },
  about: { fr: "a-propos", en: "about", de: "ueber-uns" },
  contact: { fr: "contact", en: "contact", de: "kontakt" },
  journal: { fr: "journal", en: "journal", de: "journal" },
  geneva: { fr: "geneve", en: "geneva", de: "genf" },
  privacy: { fr: "confidentialite", en: "privacy", de: "datenschutz" },
  legal: { fr: "mentions-legales", en: "legal-notice", de: "impressum" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

export function href(key: RouteKey, locale: Locale = defaultLocale, ...rest: string[]): string {
  const slug = routes[key][locale];
  // Flat, single-folder static preview (artifact): every page is "<route>.html" at the root.
  if (process.env.NEXT_PUBLIC_FLAT_PREVIEW === "1") return [slug, ...rest].filter(Boolean).join("--") + (slug || rest.length ? ".html" : "index.html");
  return "/" + [locale, slug, ...rest].filter(Boolean).join("/");
}

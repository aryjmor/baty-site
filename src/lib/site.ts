export const site = {
  name: "BATY",
  tagline: "Real estate, designed around life.",
  taglineFr: "L'immobilier, à la mesure de votre vie.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://baty.ch").replace(/\/$/, ""),
  /** Placeholders — to be replaced by the company's legal details before launch. */
  legal: {
    company: "[Raison sociale BATY — à compléter]",
    address: "[Adresse du siège — à compléter]",
    uid: "[CHE-xxx.xxx.xxx — à compléter]",
    email: "hello@baty.ch",
  },
  geo: { label: "GENÈVE, CH", coords: "46°12′ N — 6°09′ E", lat: 46.2044, lon: 6.1432 },
} as const;

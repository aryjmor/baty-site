import type { Metadata } from "next";
import { site } from "./site";
import { publishedLocales } from "@/i18n/config";

/**
 * Per-page metadata: unique title/description, canonical, hreflang for every
 * *published* locale (+ x-default), Open Graph. Path is locale-prefixed, e.g. "/fr/methode".
 */
export function pageMeta({ title, description, path, image = "/images/baty/og-baty-geneve.jpg", noindex = false }: { title: string; description: string; path: string; image?: string; noindex?: boolean }): Metadata {
  const url = site.url + path;
  const languages: Record<string, string> = Object.fromEntries(publishedLocales.map((l) => [l === "fr" ? "fr-CH" : l, site.url + path.replace(/^\/fr/, "/" + l)]));
  languages["x-default"] = url;
  return {
    title: title.includes("BATY") ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages },
    openGraph: { title, description, url, siteName: "BATY", locale: "fr_CH", type: "website", images: [{ url: site.url + image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

export const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "RealEstateAgent"],
  "@id": site.url + "/#organization",
  name: "BATY",
  url: site.url,
  slogan: "Real estate, designed around life.",
  email: site.legal.email,
  address: { "@type": "PostalAddress", streetAddress: site.legal.street, postalCode: site.legal.postalCode, addressLocality: site.legal.city, addressRegion: "GE", addressCountry: "CH" },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lon },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.legal.address)}`,
  image: site.url + "/images/baty/og-baty-geneve.jpg",
  logo: site.url + "/icon-512.png",
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: site.legal.email, availableLanguage: ["fr", "en"] },
  description: "Conseil immobilier indépendant côté acquéreur et intelligence résidentielle en Suisse romande : BATY évalue les lieux selon la qualité de vie qu'ils offrent — silence, lumière, nature, temps et confort.",
  areaServed: [{ "@type": "City", name: "Genève" }, { "@type": "AdministrativeArea", name: "Canton de Genève" }, { "@type": "AdministrativeArea", name: "Canton de Vaud" }],
  knowsAbout: ["Conseil immobilier côté acquéreur", "Analyse de bien immobilier", "Exposition au bruit", "Ensoleillement", "Qualité de vie résidentielle"],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": site.url + "/#website",
  url: site.url,
  name: "BATY",
  inLanguage: "fr-CH",
  publisher: { "@id": site.url + "/#organization" },
};

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: site.url + it.path })),
});

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { properties } from "@/content/properties";
import { articles } from "@/content/journal";
import { communes } from "@/content/communes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = ["", "/concept", "/services", "/analyse-adresse", "/recherche-immobiliere", "/collection", "/methode", "/intelligence", "/advisory", "/a-propos", "/contact", "/journal", "/geneve", "/confidentialite", "/mentions-legales"];
  return [
    ...paths.map((p) => ({ url: `${site.url}/fr${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    // Illustrative property profiles are noindex and therefore excluded.
    ...properties.filter((p) => p.status !== "illustrative").map((p) => ({ url: `${site.url}/fr/collection/${p.slug}`, lastModified: now })),
    ...articles.map((a) => ({ url: `${site.url}/fr/journal/${a.slug}`, lastModified: new Date(a.date) })),
    ...communes.filter((c) => c.published).map((c) => ({ url: `${site.url}/fr/geneve/${c.slug}`, lastModified: now })),
  ];
}

/**
 * BATY Lifestyle Match — deterministic profile (no LLM).
 * Turns questionnaire answers into a priority distribution, a summary,
 * search criteria and a suggested next action.
 */
import type { Dimension } from "@/lib/scoring/types";

export const PROJECTS = [
  { id: "primary", label: "Acheter ma résidence principale" },
  { id: "secondary", label: "Trouver une résidence secondaire" },
  { id: "invest", label: "Investir dans l'immobilier" },
  { id: "evaluate", label: "Évaluer un bien" },
  { id: "explore", label: "Explorer de nouvelles possibilités" },
] as const;

export const PRIORITIES = [
  { id: "silence", label: "Silence", dim: "silence" },
  { id: "light", label: "Lumière naturelle", dim: "light" },
  { id: "nature", label: "Nature", dim: "nature" },
  { id: "commute", label: "Trajets courts", dim: "time" },
  { id: "quality", label: "Qualité du bâtiment", dim: "comfort" },
  { id: "schools", label: "Accès aux écoles", dim: "time" },
  { id: "transport", label: "Transports publics", dim: "time" },
  { id: "privacy", label: "Intimité", dim: "silence" },
  { id: "finance", label: "Considérations financières", dim: null },
] as const;

export const TIMINGS = [
  { id: "asap", label: "Dès que possible" },
  { id: "3m", label: "D'ici trois mois" },
  { id: "6m", label: "D'ici six mois" },
  { id: "12m", label: "D'ici douze mois" },
  { id: "exploring", label: "Je me renseigne" },
] as const;

export const FINANCING = [
  { id: "secured", label: "Financement confirmé" },
  { id: "inProgress", label: "En cours d'étude" },
  { id: "notYet", label: "Pas encore abordé" },
] as const;

export type PriorityId = (typeof PRIORITIES)[number]["id"];
export type MatchAnswers = {
  project?: (typeof PROJECTS)[number]["id"];
  places: string[];
  openToSuggestions: boolean;
  reference?: string;
  budgetMin?: number;
  budgetMax?: number;
  budgetUndisclosed: boolean;
  financing?: (typeof FINANCING)[number]["id"];
  /** 0 = indifférent, 1 = important, 2 = essentiel */
  priorities: Partial<Record<PriorityId, 0 | 1 | 2>>;
  timing?: (typeof TIMINGS)[number]["id"];
};

export const emptyAnswers = (): MatchAnswers => ({ places: [], openToSuggestions: false, budgetUndisclosed: false, priorities: {} });

export type LivingProfile = {
  weights: Record<Dimension, number>;
  dominant: Dimension | null;
  summary: string;
  criteria: string[];
  nextAction: { label: string; detail: string };
  /** Sector leads. `matches` = the person's priorities this sector is generally known for; never a score. */
  areas: { name: string; why: string; region: string; matches: Dimension[] }[];
  /** Typed places outside BATY coverage (no sector reading published yet). */
  unknownPlaces: string[];
  completeness: number;
};

const DIM_LABEL: Record<Dimension, string> = { silence: "le calme", light: "la lumière", nature: "la nature", time: "le temps", comfort: "le confort du bâti" };

/**
 * Editorial leads only — not a ranking, not data-driven. Reviewed by BATY advisors.
 * `region` matches the place chips of the questionnaire; `tags` are the dimensions a
 * commune is generally known to favour (to be verified address by address).
 */
type Region = "Genève (ville)" | "Rive gauche" | "Rive droite" | "Campagne genevoise" | "Nyon et La Côte" | "Lausanne";
const AREA_HINTS: { name: string; region: Region; tags: Dimension[]; why: string }[] = [
  { name: "Genève — Champel", region: "Genève (ville)", tags: ["time", "comfort"], why: "Quartier résidentiel de la ville, parcs et Léman Express à proximité." },
  { name: "Carouge", region: "Genève (ville)", tags: ["time", "comfort"], why: "Centre animé, tout à pied, tram vers le centre de Genève." },
  { name: "Genève — Eaux-Vives", region: "Genève (ville)", tags: ["time", "light"], why: "Quais et parcs du lac, gare du Léman Express, vie de quartier." },
  { name: "Cologny", region: "Rive gauche", tags: ["silence", "light", "nature"], why: "Coteaux résidentiels ouverts sur le lac, faible densité." },
  { name: "Collonge-Bellerive", region: "Rive gauche", tags: ["nature", "silence"], why: "Rives du lac et campagne, ambiance de village." },
  { name: "Vandœuvres", region: "Rive gauche", tags: ["silence", "nature"], why: "Tissu villageois et campagne genevoise, très faible densité." },
  { name: "Chêne-Bougeries", region: "Rive gauche", tags: ["silence", "time"], why: "Quartiers résidentiels, Voie verte et Léman Express proches." },
  { name: "Veyrier", region: "Rive gauche", tags: ["nature", "light"], why: "Au pied du Salève, entre l'Arve et la campagne." },
  { name: "Versoix", region: "Rive droite", tags: ["nature", "time"], why: "Lac, rivière et forêt, gare sur la ligne Genève–Lausanne." },
  { name: "Genthod", region: "Rive droite", tags: ["silence", "light", "time"], why: "Petite commune lacustre, gare et accès rapide à Genève." },
  { name: "Grand-Saconnex", region: "Rive droite", tags: ["time", "comfort"], why: "Proche des organisations internationales et de l'aéroport." },
  { name: "Satigny", region: "Campagne genevoise", tags: ["silence", "nature", "light"], why: "Vignoble genevois, horizon dégagé, gare régionale." },
  { name: "Jussy", region: "Campagne genevoise", tags: ["silence", "nature"], why: "Campagne et forêt, calme rare, trajets plus longs." },
  { name: "Bernex", region: "Campagne genevoise", tags: ["nature", "comfort"], why: "Entre ville et campagne, quartiers récents et coteaux." },
  { name: "Nyon", region: "Nyon et La Côte", tags: ["time", "light", "nature"], why: "Ville lémanique reliée à Genève et Lausanne par le rail." },
  { name: "Coppet", region: "Nyon et La Côte", tags: ["light", "nature", "time"], why: "Bourg au bord du lac, gare sur la ligne régionale." },
  { name: "Gland", region: "Nyon et La Côte", tags: ["time", "comfort"], why: "Ville en développement entre Nyon et Rolle, desservie par le rail." },
  { name: "Pully", region: "Lausanne", tags: ["light", "time", "comfort"], why: "Bord du lac à l'est de Lausanne, transports fréquents." },
  { name: "Lutry", region: "Lausanne", tags: ["light", "nature"], why: "Bourg lacustre au pied du vignoble de Lavaux." },
];
const VAUD: Region[] = ["Nyon et La Côte", "Lausanne"];

export function buildProfile(a: MatchAnswers): LivingProfile {
  const weights: Record<Dimension, number> = { silence: 0, light: 0, nature: 0, time: 0, comfort: 0 };
  for (const p of PRIORITIES) {
    const v = a.priorities[p.id] ?? 0;
    if (p.dim && v) weights[p.dim] += v;
  }
  const total = Object.values(weights).reduce((x, y) => x + y, 0);
  const norm = Object.fromEntries(Object.entries(weights).map(([k, v]) => [k, total ? Math.round((v / total) * 100) : 20])) as Record<Dimension, number>;
  const ranked = (Object.keys(norm) as Dimension[]).sort((x, y) => norm[y] - norm[x]);
  const dominant = total ? ranked[0]! : null;

  const essentials = PRIORITIES.filter((p) => a.priorities[p.id] === 2).map((p) => p.label.toLowerCase());
  const project = PROJECTS.find((p) => p.id === a.project)?.label.toLowerCase();
  const where = a.places.length ? a.places.join(", ") : a.openToSuggestions ? "un secteur à définir ensemble" : "un secteur encore ouvert";
  const summary = dominant
    ? `Votre projet${project ? ` — ${project} —` : ""} s'oriente d'abord vers ${DIM_LABEL[dominant]}, puis ${DIM_LABEL[ranked[1]!]}. ${essentials.length ? `Vous jugez essentiels : ${essentials.join(", ")}.` : ""} Recherche envisagée : ${where}.`
    : `Vous n'avez pas encore hiérarchisé vos priorités. C'est souvent le premier sujet que nous clarifions ensemble. Recherche envisagée : ${where}.`;

  const criteria: string[] = [];
  if (a.priorities.silence) criteria.push("Exposition au bruit routier diurne idéalement sous 55 dB(A) en façade");
  if (a.priorities.light) criteria.push("Pièces de vie orientées sud à ouest, vis-à-vis dégagé");
  if (a.priorities.nature) criteria.push("Espace vert, forêt ou rive à moins de 10 minutes à pied");
  if (a.priorities.commute) criteria.push(a.reference ? `Trajet vers « ${a.reference} » à chiffrer porte à porte` : "Temps de trajet quotidien à chiffrer porte à porte");
  if (a.priorities.transport) criteria.push("Desserte en transports publics de classe A ou B (ARE)");
  if (a.priorities.schools) criteria.push("Écoles accessibles à pied ou en transport public");
  if (a.priorities.quality) criteria.push("Bâtiment récent ou rénové, état et énergie documentés");
  if (a.priorities.privacy) criteria.push("Parcelle ou étage limitant le vis-à-vis");
  if (a.budgetMin || a.budgetMax) criteria.push(`Budget ${a.budgetMin ? fmtChf(a.budgetMin) : "—"} à ${a.budgetMax ? fmtChf(a.budgetMax) : "—"}`);

  const urgent = a.timing === "asap" || a.timing === "3m";
  const nextAction =
    a.project === "evaluate"
      ? { label: "Analyser le bien identifié", detail: "Partagez l'adresse : nous complétons l'analyse préliminaire par une lecture d'expert." }
      : urgent
        ? { label: "Échanger avec un conseiller BATY", detail: "Votre calendrier est court : un premier entretien permet de cadrer secteurs et critères sans attendre." }
        : { label: "Recevoir votre profil complet", detail: "Nous vous adressons votre profil et des pistes de secteurs, sans engagement." };

  const normP = (x: string) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  /** Places typed by the person that are neither a region chip nor a commune BATY documents. */
  const unknownPlaces = a.places.filter((p) => p !== "Canton de Vaud" && !AREA_HINTS.some((h) => h.region === p || normP(h.name).includes(normP(p))));
  const areas = (() => {
    if (!dominant) return [];
    // Weight dimensions by rank so the person's top priorities decide, not the number of tags.
    const rankW = Object.fromEntries(ranked.map((d, i) => [d, norm[d] * (i === 0 ? 1.6 : i === 1 ? 1.2 : 0.7)])) as Record<Dimension, number>;
    const score = (h: (typeof AREA_HINTS)[number]) => h.tags.reduce((acc, t) => acc + rankW[t], 0) / Math.sqrt(h.tags.length);
    const norm1 = (x: string) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    const isRegion = (p: string) => p === "Canton de Vaud" || AREA_HINTS.some((h) => h.region === p);
    const named = AREA_HINTS.filter((h) => a.places.some((p) => !isRegion(p) && norm1(h.name).includes(norm1(p))));
    const wanted = new Set<Region>(a.places.flatMap((p) => (p === "Canton de Vaud" ? VAUD : AREA_HINTS.some((h) => h.region === p) ? [p as Region] : [])));
    named.forEach((h) => wanted.add(h.region));
    const top = new Set(ranked.slice(0, 3));
    const fit = (h: (typeof AREA_HINTS)[number]) => h.tags.filter((t) => top.has(t));
    const byScore = [...AREA_HINTS].sort((x, y) => score(y) - score(x));
    // Only places the person typed and that BATY does not cover: suggest nothing rather than
    // send them to Geneva by default (the profile then says which places are outside its coverage).
    if (!wanted.size && unknownPlaces.length) {
      return a.openToSuggestions ? byScore.slice(0, 2).map((h) => ({ name: h.name, region: h.region, matches: fit(h), why: `${h.why} Hors de vos lieux choisis, à considérer si votre recherche s'élargit.` })) : [];
    }
    const inRegion = wanted.size ? [...named, ...byScore.filter((h) => wanted.has(h.region) && !named.includes(h))] : byScore;
    const picks = inRegion.slice(0, 3).map((h) => ({ name: h.name, region: h.region, matches: fit(h), why: h.why }));
    // Open to suggestions: one place outside the chosen regions they may not have considered.
    if (wanted.size && a.openToSuggestions) {
      const other = byScore.find((h) => !wanted.has(h.region));
      if (other) picks.push({ name: other.name, region: other.region, matches: fit(other), why: `${other.why} À considérer aussi, hors des secteurs choisis.` });
    }
    return picks;
  })();

  const answered = [a.project, a.places.length || a.openToSuggestions ? 1 : undefined, a.budgetMax || a.budgetUndisclosed ? 1 : undefined, total ? 1 : undefined, a.timing].filter(Boolean).length;
  return { weights: norm, dominant, summary: summary.replace(/\s+/g, " ").trim(), criteria, nextAction, areas, unknownPlaces, completeness: Math.round((answered / 5) * 100) };
}

export const fmtChf = (n: number) => "CHF " + new Intl.NumberFormat("fr-CH").format(n).replace(/ |\s/g, "'");

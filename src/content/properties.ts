import type { ImageKey } from "./images";
import type { Dimension } from "@/lib/scoring/types";

/**
 * BATY Collection — ILLUSTRATIVE PROFILES ONLY.
 * No property has been supplied yet. These profiles demonstrate the editorial format and
 * the methodology; they are not listings, not for sale and not real addresses.
 * Replace with mandated properties (status "available") once real data exists — the
 * template then emits Residence/Offer structured data automatically.
 */
export type Property = {
  slug: string;
  ref: string;
  name: string;
  area: string;
  kind: string;
  status: "illustrative" | "available" | "under_offer" | "sold";
  facts: { label: string; value: string }[];
  price: string | null;
  scores: Record<Dimension, number | null>;
  highlights: string[];
  /** One-line lifestyle promise (editorial). */
  promise: string;
  /** Why BATY finds this kind of place interesting — a lifestyle argument, not a sales pitch. */
  why: string;
  hero: ImageKey;
  gallery: ImageKey[];
  overview: string;
  context: string;
  considerations: string[];
};

export const properties: Property[] = [
  {
    slug: "maison-des-coteaux", ref: "PROFIL / 001", name: "La maison des coteaux", area: "Rive gauche, canton de Genève", kind: "Maison individuelle",
    status: "illustrative", price: null,
    facts: [{ label: "Surface", value: "≈ 240 m²" }, { label: "Pièces", value: "7" }, { label: "Parcelle", value: "≈ 1 400 m²" }, { label: "Orientation", value: "Sud-ouest" }],
    scores: { silence: 84, light: 78, nature: 90, time: 56, comfort: 74 },
    promise: "Vivre entre ville et nature.",
    why: "Un calme rare qui reste relié à la ville. BATY le retient pour l'équilibre entre jardin, forêt et centre, à condition que les trajets réels le confirment.",
    highlights: ["Séjour traversant ouvert sur le jardin", "Chemin forestier à quelques minutes", "Vue lointaine sur les Alpes"],
    hero: "villa2", gallery: ["villa1", "interior2", "stone1", "lake2"],
    overview: "Un volume de pierre calcaire posé dans la pente, prolongé par une aile en bois. La maison s'ouvre à l'ouest sur un jardin planté et tourne le dos à la route d'accès.",
    context: "Environnement résidentiel peu dense, entre vergers et lisières. Les trajets vers le centre-ville demandent une voiture ou une correspondance : c'est la contrepartie du calme.",
    considerations: ["Vérifier la desserte réelle aux heures de pointe", "Contrôler l'état de l'enveloppe et de la toiture", "Demander les extraits du registre foncier et les servitudes"],
  },
  {
    slug: "residence-du-lac", ref: "PROFIL / 002", name: "Résidence au bord du lac", area: "Rive droite, bassin lémanique", kind: "Appartement en attique",
    status: "illustrative", price: null,
    facts: [{ label: "Surface", value: "≈ 165 m²" }, { label: "Pièces", value: "5" }, { label: "Étage", value: "Attique" }, { label: "Orientation", value: "Sud-est" }],
    scores: { silence: 62, light: 88, nature: 82, time: 80, comfort: 70 },
    promise: "Retrouver l'espace et la lumière.",
    why: "Un appartement où la lumière du matin, la rive et la gare tiennent dans le même quotidien. La question décisive : le silence des chambres côté rue.",
    highlights: ["Lumière du matin sur toutes les pièces de vie", "Rive accessible à pied", "Gare régionale à proximité"],
    hero: "lake6", gallery: ["interiorWide", "interior6", "lake1", "path4"],
    overview: "Un dernier étage aux larges baies, pensé pour la lumière de l'est et du sud. La terrasse prolonge le séjour vers le lac.",
    context: "Commune lacustre bien desservie par le rail. La proximité de l'axe routier se ressent sur la façade nord : l'organisation des chambres est déterminante.",
    considerations: ["Mesurer le bruit dans les chambres côté rue", "Examiner les charges et le fonds de rénovation de la PPE", "Lire les procès-verbaux des dernières assemblées"],
  },
  {
    slug: "maison-de-village", ref: "PROFIL / 003", name: "Maison de village rénovée", area: "Campagne genevoise", kind: "Maison mitoyenne",
    status: "illustrative", price: null,
    facts: [{ label: "Surface", value: "≈ 190 m²" }, { label: "Pièces", value: "6" }, { label: "Jardin", value: "≈ 300 m²" }, { label: "Rénovation", value: "Récente" }],
    scores: { silence: 88, light: 64, nature: 86, time: 48, comfort: 80 },
    promise: "Le silence, et l'école à pied.",
    why: "Des murs anciens bien rénovés dans un village vivant. La qualité de vie ne dépend pas de la taille d'un bien, mais de ce qui l'entoure.",
    highlights: ["Murs de pierre et charpente conservés", "Chemins agricoles depuis le jardin", "École de village à pied"],
    hero: "stone4", gallery: ["path2", "interior5", "stoneWide", "path5"],
    overview: "Une ancienne bâtisse de village dont les murs épais tiennent la fraîcheur l'été. La rénovation a ouvert le rez-de-chaussée vers un jardin clos.",
    context: "Un village entouré de champs et de vignes. Le calme est remarquable ; la dépendance à la voiture l'est aussi.",
    considerations: ["Vérifier la conformité des travaux réalisés", "Évaluer la performance thermique réelle", "Clarifier les règles de mitoyenneté"],
  },
  {
    slug: "pavillon-heure-bleue", ref: "PROFIL / 004", name: "Le pavillon de l'heure bleue", area: "Coteau lémanique, canton de Vaud", kind: "Villa contemporaine",
    status: "illustrative", price: null,
    facts: [{ label: "Surface", value: "≈ 280 m²" }, { label: "Pièces", value: "8" }, { label: "Parcelle", value: "≈ 2 100 m²" }, { label: "Orientation", value: "Sud" }],
    scores: { silence: 80, light: 92, nature: 84, time: 60, comfort: null },
    promise: "Habiter la lumière du soir.",
    why: "Un profil volontairement incomplet : sans données fiables sur le bâti, BATY n'attribue pas de score de confort. Nous montrons aussi ce que nous ne savons pas.",
    highlights: ["Vue ouverte sur le lac et les Alpes", "Volumes de plain-pied", "Confort : données insuffisantes"],
    hero: "dusk2", gallery: ["dusk1", "villaWide", "interior4", "lake5"],
    overview: "Un pavillon de plain-pied, entièrement vitré au sud, qui s'éclaire de l'intérieur à la tombée du jour.",
    context: "Un coteau tranquille, à distance raisonnable du rail. Les informations sur le bâti manquent : le Living Score reste partiel tant qu'une inspection n'a pas eu lieu.",
    considerations: ["Obtenir le CECB ou une expertise énergétique", "Contrôler les surchauffes estivales", "Vérifier les droits à bâtir résiduels"],
  },
];

export const STATUS_LABEL: Record<Property["status"], string> = {
  illustrative: "Exemple de recherche",
  available: "Disponible",
  under_offer: "Sous offre",
  sold: "Vendu",
};

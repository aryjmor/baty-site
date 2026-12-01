/**
 * Local editorial pages. Only communes with reviewed, original content are published
 * (`published: true`). Others appear on the schematic map without a page — no thin
 * doorway pages. Facts are deliberately general; each page links to the official sources
 * and must be reviewed by a BATY advisor before launch (see docs/CONTENT_REVIEW.md).
 * x/y are positions on a SCHEMATIC diagram (0–100), not coordinates.
 */
export type Commune = {
  slug: string;
  name: string;
  canton: "GE" | "VD";
  x: number;
  y: number;
  published: boolean;
  tagline: string;
  character?: string;
  mobility?: string;
  nature?: string;
  housing?: string;
  considerations?: string[];
};

export const communes: Commune[] = [
  {
    slug: "cologny", name: "Cologny", canton: "GE", x: 55, y: 50, published: true,
    tagline: "Coteaux résidentiels de la rive gauche, tournés vers le lac.",
    character: "Commune de la rive gauche du Léman, Cologny s'étage entre le quai et un plateau agricole. L'habitat y est majoritairement individuel et peu dense, avec de grandes parcelles et un patrimoine de maisons de maître.",
    mobility: "Accès au centre de Genève par le quai et par la route de Vandœuvres ; desserte en bus. La qualité de desserte varie fortement entre le bord du lac et le haut de la commune : elle se vérifie adresse par adresse.",
    nature: "Le lac, les rives aménagées et les espaces agricoles du plateau sont proches. Les coteaux offrent des vues dégagées vers le Jura et le Salève selon l'orientation.",
    housing: "Marché dominé par les maisons individuelles et les propriétés de grande taille ; l'offre en appartements est restreinte.",
    considerations: ["Exposition au bruit le long des axes principaux", "Servitudes de vue et règles de construction en zone villas", "Temps de trajet réels aux heures de pointe"],
  },
  {
    slug: "versoix", name: "Versoix", canton: "GE", x: 52, y: 26, published: true,
    tagline: "Entre lac, rivière et forêt, sur la ligne de la rive droite.",
    character: "Ville de la rive droite, Versoix associe un centre animé, un front de lac et de vastes secteurs boisés. La rivière du même nom traverse la commune.",
    mobility: "Gare sur la ligne ferroviaire Genève–Lausanne ; la route Suisse longe le lac. La proximité des infrastructures de transport est un atout pour la mobilité et un point d'attention pour le bruit.",
    nature: "Rives du lac, berges de la Versoix et forêts du nord de la commune offrent un accès rapide à la nature.",
    housing: "Offre mixte : appartements dans le centre, maisons individuelles dans les quartiers résidentiels et vers la forêt.",
    considerations: ["Bruit ferroviaire et routier à vérifier selon l'adresse", "Distance à pied réelle jusqu'à la gare", "Exposition et vis-à-vis des immeubles récents"],
  },
  {
    slug: "carouge", name: "Carouge", canton: "GE", x: 38, y: 74, published: true,
    tagline: "Une ville dense et vivante, aux portes de Genève.",
    character: "Ancienne ville sarde au tracé régulier, Carouge combine un centre historique très fréquenté et des quartiers en forte transformation, notamment autour de la Praille et de l'Arve.",
    mobility: "Desserte dense en tram et en bus vers le centre de Genève ; nombreux services accessibles à pied. La voiture y est rarement indispensable.",
    nature: "L'Arve et ses berges, ainsi que plusieurs parcs, offrent des respirations au sein d'un tissu urbain dense.",
    housing: "Majoritairement des appartements, anciens dans le centre historique, récents dans les nouveaux quartiers.",
    considerations: ["Animation nocturne et bruit selon les rues", "Orientation et luminosité des étages bas", "Chantiers en cours dans les quartiers en mutation"],
  },
  { slug: "geneve", name: "Genève", canton: "GE", x: 36, y: 60, published: false, tagline: "Le centre, ses quartiers et ses rives." },
  { slug: "lancy", name: "Lancy", canton: "GE", x: 26, y: 70, published: false, tagline: "Grands parcs et quartiers en transformation." },
  { slug: "veyrier", name: "Veyrier", canton: "GE", x: 52, y: 84, published: false, tagline: "Au pied du Salève." },
  { slug: "chene-bougeries", name: "Chêne-Bougeries", canton: "GE", x: 56, y: 66, published: false, tagline: "Quartiers résidentiels et Voie verte." },
  { slug: "vandoeuvres", name: "Vandœuvres", canton: "GE", x: 66, y: 54, published: false, tagline: "Campagne et faible densité." },
  { slug: "coppet", name: "Coppet", canton: "VD", x: 60, y: 14, published: false, tagline: "Bourg lacustre vaudois." },
  { slug: "nyon", name: "Nyon", canton: "VD", x: 67, y: 5, published: false, tagline: "Ville lémanique entre Genève et Lausanne." },
];

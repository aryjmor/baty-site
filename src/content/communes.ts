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
  {
    slug: "geneve", name: "Genève", canton: "GE", x: 36, y: 60, published: true,
    tagline: "Le centre, ses quartiers et ses rives.",
    character: "La ville de Genève réunit des quartiers très différents : la Vieille-Ville et ses rues anciennes, les Eaux-Vives et les Pâquis au bord du lac, Champel plus résidentiel, Plainpalais et la Jonction plus animés. D'une rue à l'autre, l'ambiance, la densité et le bruit changent nettement.",
    mobility: "Le réseau de tram et de bus est dense, et la ville compte plusieurs gares du Léman Express, dont Cornavin, Champel et Eaux-Vives. La plupart des déplacements quotidiens se font sans voiture ; le stationnement résidentiel est en revanche limité.",
    nature: "Les rives du lac, les grands parcs (La Grange, les Eaux-Vives, les Bastions) et les berges du Rhône et de l'Arve offrent des respirations à quelques minutes à pied de la plupart des quartiers.",
    housing: "Le marché se compose presque entièrement d'appartements, en propriété par étages ; les maisons individuelles y sont très rares. L'âge des immeubles et leur état énergétique varient fortement selon les quartiers.",
    considerations: ["Bruit routier et animation nocturne, à vérifier façade par façade", "Orientation et luminosité des étages bas dans les rues étroites", "Charges de copropriété et travaux votés ou à prévoir"],
  },
  {
    slug: "lancy", name: "Lancy", canton: "GE", x: 26, y: 70, published: true,
    tagline: "Grands parcs et quartiers en transformation.",
    character: "Deuxième pôle urbain de la rive gauche, Lancy se partage entre le Petit-Lancy, plus résidentiel et vallonné, et le Grand-Lancy, plus dense. Autour de la gare de Lancy-Pont-Rouge, un nouveau quartier mêlant logements, bureaux et commerces a profondément changé le secteur.",
    mobility: "La commune est desservie par deux gares du Léman Express, Lancy-Pont-Rouge et Lancy-Bachet, en plus du tram et du bus. Le temps d'accès au centre dépend surtout de la distance à pied jusqu'à l'une de ces gares.",
    nature: "Plusieurs grands parcs publics et les coteaux qui descendent vers l'Aire et le Rhône offrent des espaces verts proches, en contraste avec les secteurs plus denses.",
    housing: "Offre majoritairement composée d'appartements, avec des immeubles récents dans les quartiers en transformation et des secteurs de villas sur les hauts du Petit-Lancy.",
    considerations: ["Chantiers et évolution des quartiers proches des gares", "Bruit ferroviaire et routier près des grands axes", "Distance réelle à pied jusqu'à la gare la plus proche"],
  },
  {
    slug: "veyrier", name: "Veyrier", canton: "GE", x: 52, y: 84, published: true,
    tagline: "Au pied du Salève.",
    character: "Commune frontalière du sud du canton, Veyrier s'étend entre la boucle de l'Arve et le pied du Salève. Elle associe des secteurs de villas, des espaces agricoles et un nouveau quartier en construction, les Grands Esserts.",
    mobility: "La desserte repose sur le bus vers Carouge et Genève ; la voiture et le vélo restent très présents. Les routes de Veyrier et de Vessy ont été réaménagées pour faciliter la progression des transports publics.",
    nature: "Le Salève, les bords de l'Arve et la campagne genevoise sont à proximité immédiate : c'est l'une des communes où l'accès à la nature est le plus direct.",
    housing: "Historiquement dominée par les maisons individuelles, l'offre s'élargit avec les Grands Esserts, un quartier principalement voué au logement dont les premiers immeubles ont été livrés fin 2025.",
    considerations: ["Évolution du secteur des Grands Esserts sur plusieurs années de chantier", "Temps de trajet aux heures de pointe vers le centre", "Vues dégagées vers le Salève : servitudes et constructions futures"],
  },
  {
    slug: "chene-bougeries", name: "Chêne-Bougeries", canton: "GE", x: 56, y: 66, published: true,
    tagline: "Quartiers résidentiels et Voie verte.",
    character: "Commune résidentielle de la rive gauche, Chêne-Bougeries s'organise entre le plateau de Conches, la vallée de la Seymaz et des quartiers de villas proches de la ville.",
    mobility: "La gare Léman Express de Chêne-Bourg, dans la commune voisine, est accessible à pied ou à vélo depuis une partie du territoire. La Voie verte, aménagée sur le tracé de la ligne ferroviaire, relie le secteur aux Eaux-Vives à pied et à vélo.",
    nature: "La Seymaz, ses berges renaturées et les nombreux jardins privés donnent à la commune un caractère très vert.",
    housing: "Marché dominé par les maisons individuelles et les petits immeubles ; l'offre en appartements reste plus restreinte que dans les communes urbaines.",
    considerations: ["Bruit de la route de Chêne et des axes principaux", "Distance réelle jusqu'à la gare de Chêne-Bourg", "Règles de densification en zone villas"],
  },
  {
    slug: "vandoeuvres", name: "Vandœuvres", canton: "GE", x: 66, y: 54, published: true,
    tagline: "Campagne et faible densité.",
    character: "Vandœuvres est une commune rurale et résidentielle de la rive gauche, marquée par de grandes propriétés, des espaces agricoles et un noyau villageois.",
    mobility: "La desserte en transports publics est plus légère qu'en ville : des lignes de bus relient notamment la commune aux Trois-Chêne et à la gare Léman Express de Chêne-Bourg. La voiture reste souvent nécessaire au quotidien.",
    nature: "Champs, bois et chemins de campagne entourent la plupart des habitations ; le calme et l'espace sont les principaux atouts de la commune.",
    housing: "Marché composé presque uniquement de maisons individuelles et de grandes propriétés, avec une offre rare.",
    considerations: ["Dépendance à la voiture pour l'école et les courses", "Distance réelle aux services du quotidien", "Règles de construction en zone villas et en zone agricole"],
  },
  {
    slug: "coppet", name: "Coppet", canton: "VD", x: 60, y: 14, published: true,
    tagline: "Bourg lacustre vaudois.",
    character: "Petite ville historique du canton de Vaud au bord du Léman, Coppet est connue pour son bourg ancien et son château, à quelques minutes à pied de la gare.",
    mobility: "Coppet est le terminus vaudois de plusieurs lignes du Léman Express, avec des trains directs vers Genève. Le trajet jusqu'à Genève-Sécheron prend une vingtaine de minutes.",
    nature: "Le bord du lac et la campagne vaudoise environnante sont accessibles à pied depuis le bourg.",
    housing: "Offre mixte d'appartements dans le bourg et autour de la gare, et de maisons individuelles dans les quartiers alentour. Le canton de Vaud applique sa propre fiscalité, différente de celle de Genève.",
    considerations: ["Bruit ferroviaire et de la route Suisse selon l'adresse", "Fiscalité vaudoise à comparer avec Genève", "Distance réelle jusqu'à la gare"],
  },
  {
    slug: "nyon", name: "Nyon", canton: "VD", x: 67, y: 5, published: true,
    tagline: "Ville lémanique entre Genève et Lausanne.",
    character: "Ancienne ville romaine devenue centre régional, Nyon associe une vieille ville au-dessus du lac, un port et des quartiers résidentiels qui s'étendent vers le Jura. La ville accueille notamment le siège de l'UEFA et, chaque été, le Paléo Festival.",
    mobility: "La gare se trouve sur la ligne Genève–Lausanne, avec des liaisons fréquentes vers Genève et vers Lausanne. Le chemin de fer Nyon–Saint-Cergue dessert les hauts du district.",
    nature: "Les quais, les plages du Léman et la proximité du Jura offrent un accès rapide au lac comme à la montagne.",
    housing: "Offre variée d'appartements en ville et de maisons dans les quartiers périphériques. La fiscalité vaudoise s'applique.",
    considerations: ["Bruit ferroviaire et autoroutier selon les quartiers", "Animation estivale autour des grands événements", "Fiscalité vaudoise à comparer avec Genève"],
  },
];

import type { ImageKey } from "./images";

/**
 * BATY Journal. Author is the editorial team — no invented experts.
 * Factual claims link to primary sources; review before publication (docs/CONTENT_REVIEW.md).
 */
export type Article = {
  slug: string; title: string; dek: string; date: string; readingMin: number; image: ImageKey;
  body: ({ h: string } | { p: string } | { ul: string[] })[];
  sources: { label: string; url: string }[];
  related: { label: string; href: string }[];
};

export const articles: Article[] = [
  {
    slug: "cartes-du-bruit-logement",
    title: "Que révèlent les cartes du bruit sur votre futur logement ?",
    dek: "Les cartes nationales d'exposition au bruit sont publiques et précises. Encore faut-il savoir ce qu'elles mesurent — et ce qu'elles ne disent pas.",
    date: "2026-11-30", readingMin: 6, image: "stone5",
    body: [
      { p: "Avant même une visite, il est possible de savoir à quel niveau de bruit routier et ferroviaire une façade est exposée. En Suisse, l'Office fédéral de l'environnement (OFEV) modélise ces expositions pour l'ensemble du territoire dans sa base de données sonBASE, consultable librement sur le géoportail fédéral." },
      { h: "Ce que la carte mesure" },
      { p: "Les valeurs sont exprimées en décibels pondérés A, notés dB(A), sous la forme d'un niveau d'évaluation (Lr) calculé séparément pour le jour et pour la nuit. Il s'agit d'une modélisation : elle combine le trafic, la vitesse, le revêtement, la topographie et les obstacles pour estimer le bruit au droit des bâtiments." },
      { p: "L'échelle est logarithmique. Une hausse de 3 dB correspond à un doublement de l'énergie sonore — l'effet, par exemple, d'un trafic deux fois plus important. Une hausse d'environ 10 dB est généralement perçue comme un bruit deux fois plus fort." },
      { h: "Les repères réglementaires" },
      { p: "L'ordonnance sur la protection contre le bruit (OPB) fixe des valeurs limites selon le degré de sensibilité de la zone. Pour les zones d'habitation (degré de sensibilité II), la valeur limite d'immission du bruit routier est de 60 dB(A) le jour et de 50 dB(A) la nuit. Ces valeurs servent à l'aménagement et à l'assainissement ; elles ne décrivent pas, à elles seules, le confort d'un logement." },
      { h: "Ce que la carte ne dit pas" },
      { ul: [
        "Le bruit à l'intérieur : il dépend des fenêtres, de leur étanchéité et de l'orientation des pièces.",
        "Les bruits de voisinage, d'activités ou de chantiers, qui ne sont pas modélisés.",
        "La différence entre deux façades d'un même immeuble lorsque la résolution du modèle ne suffit pas.",
      ] },
      { h: "Comment l'utiliser avant d'acheter" },
      { p: "Consultez l'exposition de jour et de nuit, puis vérifiez où se trouvent les chambres. Un séjour côté rue et des chambres côté jardin ne vivent pas la même nuit. Lors de la visite, écoutez fenêtres fermées et ouvertes, idéalement à l'heure de pointe. Chez BATY, nous distinguons toujours l'exposition extérieure estimée et le son mesuré à l'intérieur." },
    ],
    sources: [
      { label: "OFEV — Bruit : base de données sonBASE", url: "https://www.bafu.admin.ch/bafu/fr/home/themes/bruit/etat/cartes.html" },
      { label: "Ordonnance sur la protection contre le bruit (OPB), RS 814.41", url: "https://www.fedlex.admin.ch/eli/cc/1987/338_338_338/fr" },
      { label: "Géoportail fédéral — bruit du trafic routier", url: "https://map.geo.admin.ch/?layers=ch.bafu.laerm-strassenlaerm_tag" },
    ],
    related: [{ label: "Analyser une adresse", href: "/fr/analyse-adresse" }, { label: "Notre méthode", href: "/fr/methode" }],
  },
  {
    slug: "cout-du-temps-transports",
    title: "Le véritable coût du temps passé dans les transports",
    dek: "Vingt minutes, deux fois par jour. Le calcul est simple ; ce qu'il révèle l'est moins.",
    date: "2026-11-30", readingMin: 4, image: "pathWide",
    body: [
      { p: "Le prix d'un bien s'affiche en francs. Le temps qu'il vous coûtera chaque jour n'apparaît nulle part. Pourtant, il se calcule." },
      { h: "Le calcul" },
      { p: "Prenons deux scénarios hypothétiques : un trajet de 45 minutes et un trajet de 25 minutes, aller simple, cinq jours par semaine, quarante-six semaines par an. La différence est de 20 minutes × 2 trajets × 5 jours × 46 semaines, soit 9 200 minutes : environ 153 heures par an." },
      { p: "Cela représente un peu plus de six journées entières de 24 heures — chaque année. Sur dix ans, plus de 1 500 heures." },
      { h: "Au-delà des minutes" },
      { ul: [
        "La régularité compte autant que la durée : un trajet fiable de 30 minutes peut être préférable à un trajet de 20 minutes souvent perturbé.",
        "Le mode compte aussi : le temps de train peut être un temps de lecture ; le temps de volant, rarement.",
        "Les autres trajets — école, courses, activités — s'additionnent au trajet professionnel.",
      ] },
      { h: "Comment l'intégrer à votre recherche" },
      { p: "Définissez vos destinations réelles et leurs fréquences, puis comparez les adresses en temps porte-à-porte aux heures où vous vous déplacez. Notre calculateur vous permet d'estimer l'écart entre deux scénarios ; l'analyse personnalisée BATY le chiffre pour vos destinations." },
    ],
    sources: [{ label: "Calcul BATY — scénarios hypothétiques, voir le calculateur", url: "/fr#temps" }],
    related: [{ label: "Trouver mon lieu de vie", href: "/fr/recherche-immobiliere" }, { label: "La géographie de la vie", href: "/fr/geneve" }],
  },
];

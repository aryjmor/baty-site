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
    slug: "acheter-geneve-etranger-lex-koller",
    title: "Acheter à Genève quand on n'est pas Suisse : ce que dit la Lex Koller",
    dek: "Permis C, permis B, frontalier, non-résident : les règles d'achat d'un logement en Suisse dépendent moins de la nationalité que du domicile. Les repères essentiels, avant d'aller plus loin.",
    date: "2026-12-01", readingMin: 6, image: "villa2",
    body: [
      { p: "En Suisse, l'achat d'un logement par des personnes étrangères est encadré par une loi fédérale : la loi sur l'acquisition d'immeubles par des personnes à l'étranger (LFAIE), plus connue sous le nom de Lex Koller. Son principe est simple à énoncer et plus subtil à appliquer : ce qui compte d'abord, c'est le domicile effectif en Suisse, puis le titre de séjour et la nationalité." },
      { h: "Ceux qui achètent comme un Suisse" },
      { p: "Les ressortissants d'un État de l'Union européenne ou de l'AELE domiciliés en Suisse, ainsi que les titulaires d'un permis C (autorisation d'établissement), ne sont pas considérés comme des « personnes à l'étranger ». Ils peuvent acheter un logement aux mêmes conditions qu'un ressortissant suisse." },
      { h: "Permis B d'un pays tiers : la résidence principale" },
      { p: "Selon les règles en vigueur, une personne domiciliée en Suisse avec une autorisation de séjour valable (généralement un permis B) peut acheter sans autorisation le logement qui sera sa résidence principale. Elle doit l'occuper elle-même ; un achat pour louer n'entre pas dans ce cadre." },
      { h: "Frontaliers et non-résidents" },
      { ul: [
        "Un frontalier ressortissant de l'UE ou de l'AELE (permis G) peut acquérir sans autorisation une résidence secondaire dans la région de son lieu de travail.",
        "Pour les non-résidents, l'achat d'une résidence secondaire n'est possible que dans certaines régions et sous conditions. Dans certains cantons, dont Genève, ces ventes à des personnes à l'étranger ne sont pas possibles.",
        "Les locaux professionnels servant d'établissement stable obéissent à d'autres règles.",
      ] },
      { h: "Une loi en cours de révision" },
      { p: "Le Conseil fédéral a mis en consultation au printemps 2026 un durcissement de la Lex Koller. Parmi les mesures proposées figure une obligation d'autorisation pour l'achat d'une résidence principale par des ressortissants de pays tiers titulaires d'un permis B. Ces mesures n'étaient pas en vigueur au moment de la rédaction de cet article : avant toute démarche, vérifiez l'état de la loi auprès des autorités ou d'un notaire." },
      { h: "Ce que BATY vérifie avec vous" },
      { p: "Avant de chercher, nous clarifions votre situation : domicile, titre de séjour, projet d'occupation et calendrier. Les questions juridiques relèvent d'un notaire ou d'un avocat ; notre rôle est de vous éviter de vous attacher à un bien que vous ne pourriez pas acheter, et de bâtir votre recherche sur une base solide." },
    ],
    sources: [
      { label: "ch.ch — Achat d'un bien immobilier par des étrangers", url: "https://www.ch.ch/fr/achat-immobilier-etrangers" },
      { label: "État de Genève — Acquisition de biens immobiliers par des personnes à l'étranger", url: "https://www.ge.ch/acquisition-biens-immobiliers-personnes-etranger" },
      { label: "LFAIE, RS 211.412.41", url: "https://www.fedlex.admin.ch/eli/cc/1984/1148_1148_1148/fr" },
    ],
    related: [{ label: "BATY Advisory", href: "/fr/advisory" }, { label: "Prendre rendez-vous", href: "/fr/contact" }],
  },
  {
    slug: "leman-express-carte-des-trajets",
    title: "Léman Express : comment le train a redessiné la carte des trajets genevois",
    dek: "Depuis décembre 2019, cinq nouvelles gares genevoises et un réseau régional transfrontalier ont changé ce que « proche » veut dire. Ce qu'il faut regarder avant d'acheter.",
    date: "2026-12-01", readingMin: 5, image: "lakeWide",
    body: [
      { p: "Le 15 décembre 2019, le Léman Express a été mis en service. Ce réseau ferroviaire régional relie Genève à la Haute-Savoie, à l'Ain et au canton de Vaud, avec plusieurs lignes qui traversent la ville au lieu de s'y arrêter." },
      { h: "Cinq nouvelles gares dans le canton" },
      { p: "Lancy-Pont-Rouge, Lancy-Bachet, Genève-Champel, Genève-Eaux-Vives et Chêne-Bourg sont les cinq gares créées au cœur de l'agglomération. Entre Annemasse et Coppet, le cœur du réseau offre jusqu'à six trains par heure et par sens aux heures de pointe." },
      { h: "Ce que cela change pour un acheteur" },
      { ul: [
        "La distance en kilomètres compte moins que la distance à pied jusqu'à une gare : deux adresses voisines peuvent avoir des temps de trajet très différents.",
        "Les quartiers autour des nouvelles gares se transforment : logements, bureaux et commerces y ont été ou y seront construits, avec des années de chantier.",
        "La proximité immédiate d'une ligne ferroviaire est un atout pour la mobilité et un point d'attention pour le bruit.",
      ] },
      { h: "Lire la qualité de desserte" },
      { p: "L'Office fédéral du développement territorial (ARE) publie des niveaux de qualité de desserte par les transports publics, calculés à partir des horaires. Ils permettent de comparer objectivement deux adresses : fréquence des passages, type de transport, distance à l'arrêt." },
      { h: "Comment BATY l'intègre" },
      { p: "Pour chaque adresse, nous calculons les trajets porte-à-porte vers vos destinations réelles, aux heures où vous vous déplacez, et nous les croisons avec l'exposition au bruit des façades. Une gare à six minutes à pied ne vaut pas la même chose qu'une gare sous les fenêtres de la chambre." },
    ],
    sources: [
      { label: "État de Genève — Léman Express, les nouvelles gares", url: "https://www.ge.ch/document/17032/telecharger" },
      { label: "ARE — Niveaux de qualité de desserte par les transports publics", url: "https://www.are.admin.ch/dam/fr/sd-web/AZsFQRE7tiOY/oev-gueteklassen-berechnungsmethodikare.pdf" },
      { label: "Léman Express — plan du réseau", url: "https://www.lemanexpress.com/" },
    ],
    related: [{ label: "Analyser une adresse", href: "/fr/analyse-adresse" }, { label: "La géographie de la vie", href: "/fr/geneve" }],
  },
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

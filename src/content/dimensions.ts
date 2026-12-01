import type { ImageKey } from "./images";
import type { Dimension } from "@/lib/scoring/types";

export type DimensionContent = {
  id: Dimension;
  n: string;
  name: string;
  question: string;
  body: string;
  measure: string;
  annotation: string;
  example: { value: string; unit: string; caption: string };
  distinction: string;
  image: ImageKey;
  sources: string;
};

/** Example values are explicitly illustrative — never presented as a real address. */
export const dimensions: DimensionContent[] = [
  {
    id: "silence", n: "01", name: "Silence", question: "Comment dormirez-vous ?",
    body: "Le bruit extérieur se lit sur les cartes nationales d'exposition : routes, rails, jour et nuit. Il ne dit pas encore ce que vous entendrez dans la chambre — cela dépend des fenêtres, de l'orientation et de l'étage. Nous séparons toujours les deux.",
    measure: "Exposition extérieure estimée en dB(A), de jour et de nuit, puis mesure intérieure lors d'une visite.",
    annotation: "SILENCE / dB(A)", example: { value: "48", unit: "dB(A)", caption: "Nuit, façade arrière" },
    distinction: "Exposition extérieure estimée ≠ son mesuré à l'intérieur.", image: "stone5", sources: "OFEV — sonBASE",
  },
  {
    id: "light", n: "02", name: "Lumière", question: "Comment commencerez-vous vos journées ?",
    body: "Orientation, dégagement, saison : la même surface n'offre pas la même vie selon qu'elle regarde le sud-ouest ou un mur voisin. Nous lisons le potentiel d'ensoleillement des façades et la course du soleil de décembre à juin.",
    measure: "Rayonnement annuel des façades (kWh/m²·an), orientation des pièces de vie, ombres portées à vérifier sur place.",
    annotation: "LUMIÈRE / SUD-OUEST", example: { value: "Sud-Ouest", unit: "orientation", caption: "Séjour, lumière d'après-midi" },
    distinction: "Le potentiel solaire d'un bâtiment ne garantit pas la lumière d'un étage donné.", image: "interior1", sources: "OFEN — Potentiel solaire des façades",
  },
  {
    id: "nature", n: "03", name: "Nature", question: "Qu'y aura-t-il derrière votre porte ?",
    body: "Un parc à quatre minutes change un dimanche, une rive à dix change une saison. Nous mesurons l'accès à pied aux forêts, aux parcs, aux cours d'eau et au lac — pas leur simple présence sur une carte.",
    measure: "Temps de marche vers l'eau, les parcs et les forêts ; part de végétation dans le voisinage.",
    annotation: "NATURE / 04 MIN", example: { value: "04", unit: "min à pied", caption: "Jusqu'au premier chemin en forêt" },
    distinction: "Distance réelle à pied, pas à vol d'oiseau, lors de l'analyse complète.", image: "path6", sources: "swisstopo — swissTLM3D · OpenStreetMap",
  },
  {
    id: "time", n: "04", name: "Temps", question: "Combien de temps passerez-vous dans les transports ?",
    body: "Vingt minutes de trajet en plus, cinq jours par semaine, c'est plus d'une semaine entière par an. Nous traduisons la desserte, les trajets quotidiens et l'accès aux écoles et services en heures de vie.",
    measure: "Classe de desserte en transports publics, arrêt le plus proche, trajet porte-à-porte vers vos destinations.",
    annotation: "TEMPS / 25 MIN", example: { value: "25", unit: "min", caption: "Porte-à-porte vers le centre" },
    distinction: "Les scénarios de trajet sont calculés pour vos destinations, jamais supposés.", image: "path1", sources: "ARE — Classes de desserte · OFT · opendata.ch",
  },
  {
    id: "comfort", n: "05", name: "Confort", question: "Comment vous sentirez-vous chez vous ?",
    body: "Époque de construction, énergie de chauffage, enveloppe, matériaux, travaux à prévoir : un bâtiment se vit en hiver comme en été. Nous rassemblons ce que disent les registres et ce que révèle une visite attentive.",
    measure: "Données du registre fédéral des bâtiments, documents techniques, inspection par des spécialistes indépendants.",
    annotation: "CONFORT / RegBL", example: { value: "2011", unit: "rénovation", caption: "Enveloppe rénovée" },
    distinction: "Un indicateur indirect, à confirmer par une expertise du bâtiment.", image: "stone2", sources: "OFS — RegBL · CECB",
  },
];

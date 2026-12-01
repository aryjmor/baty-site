/**
 * The three ways to work with BATY (audit 1.12.2026, P0 « trois portes d'entrée »).
 * Only operational services are listed. Prices are published only once validated:
 * `price` stays null until BATY approves it (proposed for Expertise: from CHF 490).
 */
export type Service = {
  id: "intelligence" | "expertise" | "advisory";
  label: string;
  situation: string;
  promise: string;
  deliverables: string[];
  limits: string[];
  price: string;
  priceNote: string;
  cta: { label: string; route: "analysis" | "contact" | "match" };
  dark?: boolean;
};

export const services: Service[] = [
  {
    id: "intelligence",
    label: "Intelligence",
    situation: "Vous avez trouvé une adresse.",
    promise: "Une lecture préliminaire de l'adresse et de son environnement, en quelques secondes, à partir des données publiques fédérales.",
    deliverables: ["Exposition au bruit routier et ferroviaire, jour et nuit", "Potentiel solaire des façades, accès à la nature, desserte", "Époque et caractéristiques du bâtiment (RegBL)", "Un Profil BATY lisible, sources citées"],
    limits: ["Données modélisées, sans visite ni mesure sur place", "Pas d'estimation de prix"],
    price: "Gratuit",
    priceNote: "Sans inscription. L'adresse n'est pas conservée.",
    cta: { label: "Analyser une adresse", route: "analysis" },
  },
  {
    id: "expertise",
    label: "Expertise",
    situation: "Vous souhaitez acheter ce bien.",
    promise: "Une analyse approfondie d'un bien précis avant l'offre : environnement, bâtiment, documents et prix, avec une recommandation écrite.",
    deliverables: ["Lecture complète de l'environnement et des trajets vers vos destinations", "Bâtiment, énergie et travaux à prévoir, avec un expert indépendant si nécessaire", "Registre foncier, servitudes, règlement de PPE", "Avis argumenté sur le prix et recommandation : acheter, négocier ou renoncer"],
    limits: ["Ne remplace ni l'expertise d'un architecte ni l'acte notarié", "Délais et périmètre confirmés par écrit avant de commencer"],
    price: "Sur devis",
    priceNote: "Tarif fixe communiqué avant tout engagement.",
    cta: { label: "Demander une analyse", route: "contact" },
  },
  {
    id: "advisory",
    label: "Advisory",
    situation: "Vous cherchez encore.",
    promise: "Une recherche sur mandat, de la définition de votre projet jusqu'à la signature, uniquement pour l'acquéreur.",
    deliverables: ["Profil BATY et cahier des charges", "Sélection des communes, veille et présélection argumentée", "Analyse de chaque bien retenu, visites, avis sur le prix", "Négociation, coordination notaire, banque et experts"],
    limits: ["BATY ne représente aucun vendeur", "Mandat, honoraires et durée fixés par écrit avant de commencer"],
    price: "Sur mandat",
    priceNote: "Premier entretien sans engagement.",
    cta: { label: "Démarrer ma recherche", route: "match" },
    dark: true,
  },
];

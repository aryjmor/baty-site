/**
 * TEMPORARY PLACEHOLDER TEAM — layout preview only.
 * These six people are invented to show the rendering of the About page. They must be
 * replaced by BATY's real team (names, roles, bios, photos) before the site goes live.
 * `scripts/` and the production build warn while TEAM_IS_PLACEHOLDER is true.
 */
export const TEAM_IS_PLACEHOLDER = true;

export type Member = { initials: string; name: string; role: string; focus: string; bio: string };

export const team: Member[] = [
  { initials: "CR", name: "Camille Rochat", role: "Fondatrice · Conseil acquéreur", focus: "Stratégie de recherche, négociation",
    bio: "Accompagne les acheteurs de la première question à la signature. Elle définit avec chaque client ce que doit offrir son futur lieu de vie avant de parler de biens." },
  { initials: "JF", name: "Julien Favre", role: "Associé · BATY Advisory", focus: "Marché genevois, valeur et prix",
    bio: "Lit le marché genevois et la côte vaudoise, prépare les avis sur le prix demandé et conduit les négociations aux côtés des clients." },
  { initials: "LB", name: "Léa Bonvin", role: "Données & cartographie", focus: "Géodonnées, Living Score",
    bio: "Fait parler les données publiques suisses : bruit, ensoleillement, desserte, bâtiments. Elle veille à ce que chaque chiffre affiche sa source et sa limite." },
  { initials: "MA", name: "Marc Aebischer", role: "Architecte conseil", focus: "Bâtiment, rénovation, énergie",
    bio: "Visite les biens avec un regard d'architecte : enveloppe, lumière réelle des pièces, travaux à prévoir et potentiel de transformation." },
  { initials: "SM", name: "Sofia Moretti", role: "Conseillère acquéreurs", focus: "Installation à Genève, familles",
    bio: "Accompagne les familles et les personnes qui s'installent en Suisse romande : écoles, trajets, quartiers, démarches. En français, anglais et italien." },
  { initials: "TK", name: "Thomas Keller", role: "Produit & expérience", focus: "Analyse d'adresse, Lifestyle Match",
    bio: "Conçoit les outils qui permettent à chacun de comprendre un lieu avant de le visiter, et les fait évoluer avec les retours des clients." },
];

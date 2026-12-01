/**
 * Image manifest — single source of truth for every photograph used on the site.
 * All current visuals are AI-generated concept images supplied in the BATY art-direction
 * pack (docs/art-direction). They are ILLUSTRATIVE: they do not depict real properties,
 * real listings or documentary views of Geneva. Native resolution ≈ 470–720 px:
 * suitable for prototyping, NOT for launch. Replace with commissioned photography.
 */
export type BatyImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  subject: string;
  composition: string;
  usage: string;
  kind: "illustrative" | "documentary";
  license: string;
};

/** Root-relative in production; relative in the flat artifact preview (served from a sub-path). */
const BASE = process.env.NEXT_PUBLIC_FLAT_PREVIEW === "1" ? "images/baty/" : "/images/baty/";

const LICENSE = "Image conceptuelle générée pour BATY (pack DA), usage interne / prototype";

const img = (
  file: string,
  width: number,
  height: number,
  alt: string,
  subject: string,
  composition: string,
  usage: string,
): BatyImage => ({ src: `${BASE}${file}`, width, height, alt, subject, composition, usage, kind: "illustrative", license: LICENSE });

export const images = {
  villa1: img("baty-villa-exterieur-01.webp", 498, 499, "Maison contemporaine en pierre claire et bois, ouverte sur un jardin, montagnes à l'horizon", "Villa contemporaine", "Carré, trois-quarts", "Collection"),
  villa2: img("baty-villa-exterieur-02.webp", 505, 505, "Volume de pierre calcaire sous un chêne, grandes baies vitrées et lumière de fin d'après-midi", "Villa contemporaine", "Carré, cadrage sous feuillage", "Hero"),
  villaWide: img("baty-villa-exterieur-03.webp", 718, 355, "Maison basse en pierre et bois dans un jardin, vue panoramique vers les Alpes", "Villa contemporaine", "Panoramique 2:1", "Collection / Chapitre 01"),
  villa4: img("baty-villa-exterieur-04.webp", 507, 506, "Façade en pierre et bardage bois derrière des graminées, lumière chaude", "Villa contemporaine", "Carré", "Collection"),
  villa5: img("baty-villa-exterieur-05.webp", 501, 502, "Maison de plain-pied avec baie vitrée et toit plat, jardin planté", "Villa contemporaine", "Carré", "Collection"),
  villa6: img("baty-villa-exterieur-06.webp", 475, 543, "Angle d'une maison en pierre claire avec avant-toit en bois", "Villa contemporaine", "Portrait 7:8", "Collection"),
  lake1: img("baty-lac-alpes-01.webp", 501, 499, "Lac calme au crépuscule, chaîne de montagnes en arrière-plan", "Lac et Alpes", "Carré, horizon bas", "Nature"),
  lake2: img("baty-lac-alpes-02.webp", 505, 505, "Lac Léman vu depuis la rive, branches au premier plan, Alpes enneigées", "Lac et Alpes", "Carré", "Nature / Journée"),
  lakeWide: img("baty-lac-alpes-03.webp", 718, 355, "Panorama d'un lac avec un jet d'eau au loin et des montagnes", "Lac et Alpes", "Panoramique 2:1", "Géographie"),
  lake4: img("baty-lac-alpes-04.webp", 505, 506, "Lac à l'aube, lumière rosée sur les montagnes", "Lac et Alpes", "Carré", "Journée — matin"),
  lake5: img("baty-lac-alpes-05.webp", 500, 502, "Vue sur un lac depuis un coteau boisé, Alpes enneigées", "Lac et Alpes", "Carré", "Nature"),
  lake6: img("baty-lac-alpes-06.webp", 467, 543, "Lac et montagnes encadrés par des branches", "Lac et Alpes", "Portrait", "Nature"),
  interior1: img("baty-salon-lumiere-01.webp", 497, 499, "Salon minéral baigné de lumière naturelle, baie vitrée sur des arbres", "Intérieur", "Carré", "Lumière"),
  interior2: img("baty-salon-lumiere-02.webp", 504, 505, "Séjour en pierre et bois, table basse, lumière latérale", "Intérieur", "Carré", "Confort"),
  interiorWide: img("baty-salon-lumiere-03.webp", 718, 354, "Grand séjour ouvert sur un jardin, mobilier bas et lumière douce", "Intérieur", "Panoramique 2:1", "Lumière"),
  interior4: img("baty-salon-lumiere-04.webp", 506, 506, "Salon chaleureux en travertin et chêne, fin de journée", "Intérieur", "Carré", "Journée — soir"),
  interior5: img("baty-salon-lumiere-05.webp", 501, 502, "Séjour sous plafond en bois, cheminée, baie sur le jardin", "Intérieur", "Carré", "Confort"),
  interior6: img("baty-salon-lumiere-06.webp", 469, 543, "Rideaux en lin filtrant la lumière du matin", "Intérieur", "Portrait", "Journée — matin"),
  stone1: img("baty-pierre-bois-01.webp", 498, 501, "Mur de pierre calcaire et lames de bois, ombres de feuillage", "Matières", "Carré", "Méthode"),
  stone2: img("baty-pierre-bois-02.webp", 505, 506, "Pierre claire et bois vertical sous une lumière rasante", "Matières", "Carré", "Confort"),
  stoneWide: img("baty-pierre-bois-03.webp", 718, 354, "Détail panoramique de pierre et de bois", "Matières", "Panoramique 2:1", "Méthode"),
  stone4: img("baty-pierre-bois-04.webp", 507, 507, "Texture de pierre et menuiserie en chêne", "Matières", "Carré", "Méthode"),
  stone5: img("baty-pierre-bois-05.webp", 501, 504, "Angle de pierre taillée et bois, ombre portée", "Matières", "Carré", "Silence"),
  stone6: img("baty-pierre-bois-06.webp", 475, 523, "Arête de pierre et panneau de bois, lumière chaude", "Matières", "Portrait", "Confort"),
  path1: img("baty-chemin-campagne-01.webp", 501, 501, "Route de campagne bordée d'arbres et de murets de pierre", "Mobilité", "Carré, point de fuite", "Temps"),
  path2: img("baty-chemin-campagne-02.webp", 505, 506, "Chemin ombragé menant vers un village", "Mobilité", "Carré", "Journée — école"),
  pathWide: img("baty-chemin-campagne-03.webp", 718, 357, "Allée arborée vers un village, montagnes au loin", "Mobilité", "Panoramique 2:1", "Temps"),
  path4: img("baty-chemin-campagne-04.webp", 505, 507, "Rue de village sous les arbres, lumière du matin", "Mobilité", "Carré", "Journée"),
  path5: img("baty-chemin-campagne-05.webp", 500, 504, "Route entre les arbres avec vue sur les montagnes", "Mobilité", "Carré", "Journée — dehors"),
  path6: img("baty-chemin-campagne-06.webp", 467, 523, "Chemin rural et grand arbre", "Mobilité", "Portrait", "Temps"),
  dusk1: img("baty-villa-crepuscule-01.webp", 497, 501, "Maison éclairée de l'intérieur à l'heure bleue, lac en contrebas", "Heure bleue", "Carré", "Conversion"),
  dusk2: img("baty-villa-crepuscule-02.webp", 504, 506, "Villa au crépuscule, escalier extérieur éclairé", "Heure bleue", "Carré", "Journée — retour"),
  duskWide: img("baty-villa-crepuscule-03.webp", 718, 357, "Maison basse éclairée au crépuscule, jardin sombre", "Heure bleue", "Panoramique 2:1", "Conversion"),
  dusk4: img("baty-villa-crepuscule-04.webp", 506, 507, "Maison sur deux niveaux éclairée à la nuit tombante", "Heure bleue", "Carré", "Journée — repos"),
  dusk5: img("baty-villa-crepuscule-05.webp", 501, 504, "Baie vitrée illuminée et terrasse en pierre au crépuscule", "Heure bleue", "Carré", "Collection"),
  dusk6: img("baty-villa-crepuscule-06.webp", 469, 523, "Angle de maison éclairé sous un arbre, ciel bleu nuit", "Heure bleue", "Portrait", "Conversion"),
  team1: { ...img("baty-conseil-equipe-01.webp", 1400, 2100, "Quatre personnes autour d'une table de travail, plans et échantillons de matériaux", "Conseil", "Portrait 2:3, plongée", "À propos"), license: "Unsplash — ThisIsEngineering (licence Unsplash), étalonnée pour BATY. Ne représente pas l'équipe BATY." },
} as const;

export type ImageKey = keyof typeof images;

/** Interim upscaled versions (Lanczos3, see scripts/upscale.mjs) for full-bleed and large formats. */
const HD = new Set(["path6","villaWide","lakeWide","duskWide","pathWide","interiorWide","stoneWide","dusk1","villa2","lake4","interior6","path2","path4","lake2","dusk2","dusk4","stone5","interior1","lake5","path1","stone2","interior4","interior5","stone4","villa1","lake6"]);
export function large(k: ImageKey): BatyImage {
  const i = images[k];
  if (!HD.has(k)) return i;
  const w = i.width > i.height * 1.5 ? 2000 : 1400;
  return { ...i, src: i.src.replace("/baty/", "/baty/hd/"), width: w, height: Math.round((i.height / i.width) * w) };
}

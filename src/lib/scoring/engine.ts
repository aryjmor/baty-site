import { linear, scoringConfig as C, SCORING_VERSION } from "./config";
import { DIMENSIONS, type Confidence, type Dimension, type DimensionScore, type Indicator, type LivingScore } from "./types";

const num = (i: Indicator | undefined) => (i && typeof i.value === "number" ? i.value : null);
const find = (list: Indicator[], id: string) => list.find((i) => i.id === id);
const minConfidence = (list: Confidence[]): Confidence | null => {
  if (!list.length) return null;
  if (list.includes("low")) return "low";
  if (list.includes("medium")) return "medium";
  return "high";
};

type Scorer = (ind: Indicator[]) => { score: number | null; used: Indicator[]; missing: string[] };

/** Energetic sum of two sound levels in dB. */
export const dbSum = (a: number, b: number) => 10 * Math.log10(10 ** (a / 10) + 10 ** (b / 10));

const scorers: Record<Dimension, Scorer> = {
  silence(ind) {
    const roadDay = find(ind, "noise.road.day");
    const railDay = find(ind, "noise.rail.day");
    const roadNight = find(ind, "noise.road.night");
    const rd = num(roadDay);
    if (rd === null) return { score: null, used: [], missing: ["Bruit routier diurne (sonBASE)"] };
    const day = num(railDay) !== null ? dbSum(rd, num(railDay)!) : rd;
    const dayScore = linear(day, C.silence.day);
    const n = num(roadNight);
    const score = n === null ? dayScore : Math.round(dayScore * (1 - C.silence.nightWeight) + linear(n, C.silence.night) * C.silence.nightWeight);
    return { score, used: [roadDay, railDay, roadNight].filter(Boolean) as Indicator[], missing: n === null ? ["Bruit routier nocturne"] : [] };
  },
  light(ind) {
    const f = find(ind, "light.facade.best");
    const v = num(f);
    if (v === null) return { score: null, used: [], missing: ["Rayonnement solaire sur façade (BFE)"] };
    return { score: linear(v, C.light.facade), used: [f!], missing: ["Ombres portées du voisinage", "Étage et vis-à-vis du logement"] };
  },
  nature(ind) {
    const w = find(ind, "nature.water.walk");
    const g = find(ind, "nature.green.walk");
    const vals = [num(w), num(g)].filter((x): x is number => x !== null);
    if (!vals.length) return { score: null, used: [], missing: ["Espaces verts et forêts à proximité"] };
    const best = Math.min(...vals);
    return {
      score: linear(best, C.nature.walkMinutes),
      used: [w, g].filter(Boolean) as Indicator[],
      missing: num(g) === null ? ["Parcs et forêts (source OpenStreetMap non configurée)"] : [],
    };
  },
  time(ind) {
    const cls = find(ind, "time.transport.class");
    const stop = find(ind, "time.stop.walk");
    if (!cls && num(stop) === null) return { score: null, used: [], missing: ["Desserte en transports publics"] };
    const clsKey = typeof cls?.value === "string" ? cls.value.charAt(0) : "";
    const clsScore = cls ? (C.time.classes[clsKey] ?? C.time.noClass) : null;
    const stopScore = num(stop) !== null ? linear(num(stop)!, C.time.stopMinutes) : null;
    const parts = [clsScore, stopScore].filter((x): x is number => x !== null);
    return {
      score: Math.round(parts.reduce((a, b) => a + b, 0) / parts.length),
      used: [cls, stop].filter(Boolean) as Indicator[],
      missing: ["Temps de trajet vers votre destination (à préciser)"],
    };
  },
  comfort(ind) {
    const period = find(ind, "comfort.period");
    const energy = find(ind, "comfort.energy");
    const p = num(period);
    if (p === null || C.comfort.periodScore[p] === undefined)
      return { score: null, used: [], missing: ["Période de construction (RegBL)"] };
    let s = C.comfort.periodScore[p]!;
    const e = num(energy);
    if (e !== null) s += C.comfort.energyAdjust[e] ?? 0;
    return {
      score: Math.max(0, Math.min(100, s)),
      used: [period!, energy].filter(Boolean) as Indicator[],
      missing: ["Rénovations réalisées", "Performance thermique mesurée (CECB)", "Acoustique intérieure"],
    };
  },
};

export function scoreDimension(dimension: Dimension, indicators: Indicator[]): DimensionScore {
  const own = indicators.filter((i) => i.dimension === dimension);
  const { score, used, missing } = scorers[dimension](own);
  return {
    dimension,
    score,
    confidence: score === null ? null : minConfidence(used.map((u) => u.confidence)),
    verification: used.length && used.every((u) => u.verification === "verified") ? "verified" : "estimated",
    indicators: own,
    missing,
  };
}

/** BATY Living Score — objective assessment of a place. Never personalised. */
export function computeLivingScore(indicators: Indicator[], weights: Record<Dimension, number> = C.weights): LivingScore {
  const dimensions = Object.fromEntries(DIMENSIONS.map((d) => [d, scoreDimension(d, indicators)])) as Record<Dimension, DimensionScore>;
  const avail = DIMENSIONS.filter((d) => dimensions[d].score !== null);
  let score: number | null = null;
  if (avail.length >= C.minDimensions) {
    const wsum = avail.reduce((a, d) => a + weights[d], 0);
    score = Math.round(avail.reduce((a, d) => a + dimensions[d].score! * weights[d], 0) / wsum);
  }
  return { score, dimensions, available: avail.length, method: SCORING_VERSION };
}

/**
 * BATY Lifestyle Match — personalised alignment between a place and a person's priorities.
 * Distinct from the Living Score: same inputs, user weights, and it reports coverage.
 */
export function computeLifestyleMatch(living: LivingScore, priorities: Record<Dimension, number>) {
  const avail = DIMENSIONS.filter((d) => living.dimensions[d].score !== null && priorities[d] > 0);
  const total = DIMENSIONS.reduce((a, d) => a + priorities[d], 0);
  const covered = avail.reduce((a, d) => a + priorities[d], 0);
  const coverage = total ? covered / total : 0;
  if (coverage < 0.6) return { match: null, coverage };
  const match = Math.round(avail.reduce((a, d) => a + living.dimensions[d].score! * priorities[d], 0) / covered);
  return { match, coverage };
}

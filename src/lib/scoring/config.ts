import type { Dimension } from "./types";

/**
 * Scoring configuration — every threshold is explicit, versioned and documented
 * in docs/METHODOLOGY.md. Changing a value here changes the method version.
 */
export const SCORING_VERSION = "2026.11-v0.1";

/** Linear normalisation: `worst` maps to 0, `best` maps to 100, clamped. */
export type Linear = { worst: number; best: number };

export const scoringConfig = {
  /** Minimum number of dimensions with data before an aggregate Living Score is shown. */
  minDimensions: 3,
  /** Default (equal) weights for the Living Score. Lifestyle Match uses user weights instead. */
  weights: { silence: 1, light: 1, nature: 1, time: 1, comfort: 1 } satisfies Record<Dimension, number>,
  silence: {
    /** Lr day, dB(A), façade most exposed. 70 ≈ OPB alarm value (DS II), 45 ≈ quiet residential. */
    day: { worst: 70, best: 45 } satisfies Linear,
    /** Lr night, dB(A). */
    night: { worst: 60, best: 35 } satisfies Linear,
    nightWeight: 0.5,
  },
  light: {
    /** Mean annual irradiation on the best façade, kWh/m²·an (BFE Sonnendach/Sonnenfassade). */
    facade: { worst: 300, best: 900 } satisfies Linear,
  },
  nature: {
    /** Walking minutes to nearest water body / green area (80 m/min). */
    walkMinutes: { worst: 20, best: 3 } satisfies Linear,
  },
  time: {
    /** ARE public transport quality classes (ÖV-Güteklassen). */
    classes: { A: 100, B: 80, C: 60, D: 40 } as Record<string, number>,
    noClass: 20,
    /** Walking minutes to the nearest stop. */
    stopMinutes: { worst: 15, best: 2 } satisfies Linear,
  },
  comfort: {
    /** Construction period (GWR GBAUP) as weak proxy of envelope standard. */
    periodScore: {
      8011: 45, 8012: 40, 8013: 35, 8014: 35, 8015: 40, 8016: 50, 8017: 55, 8018: 60, 8019: 65,
      8020: 70, 8021: 75, 8022: 85, 8023: 90,
    } as Record<number, number>,
    /** Bonus/malus by main heating energy source (GWR GENH1). */
    energyAdjust: { 7510: 8, 7511: 8, 7512: 8, 7513: 8, 7501: 6, 7580: 4, 7581: 4, 7582: 4, 7520: -4, 7530: -8 } as Record<number, number>,
  },
} as const;

export function linear(v: number, { worst, best }: Linear): number {
  const t = (v - worst) / (best - worst);
  return Math.round(Math.max(0, Math.min(1, t)) * 100);
}

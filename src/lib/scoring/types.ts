export const DIMENSIONS = ["silence", "light", "nature", "time", "comfort"] as const;
export type Dimension = (typeof DIMENSIONS)[number];

export type Confidence = "high" | "medium" | "low";
/** estimated = derived from models/registers; verified = measured on site by BATY. */
export type Verification = "estimated" | "verified";

/** One observed input, always carrying its provenance. */
export type Indicator = {
  id: string;
  dimension: Dimension;
  label: string;
  value: number | string | null;
  unit?: string;
  source: string;
  sourceUrl?: string;
  sourceDate?: string;
  verification: Verification;
  confidence: Confidence;
  note?: string;
};

export type DimensionScore = {
  dimension: Dimension;
  /** 0–100, or null when "Données insuffisantes". */
  score: number | null;
  confidence: Confidence | null;
  verification: Verification;
  indicators: Indicator[];
  missing: string[];
};

export type LivingScore = {
  /** Aggregate 0–100 or null when fewer than `minDimensions` are available. */
  score: number | null;
  dimensions: Record<Dimension, DimensionScore>;
  available: number;
  method: string;
};

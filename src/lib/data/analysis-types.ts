import type { LivingScore } from "@/lib/scoring/types";

export type AnalysisMode = "live" | "demo";

export type AddressAnalysis = {
  mode: AnalysisMode;
  address: { label: string; lat: number; lon: number; e: number; n: number };
  generatedAt: string;
  living: LivingScore;
  context: Record<string, string | number | null>;
  providers: { id: string; name: string; status: "ok" | "empty" | "error" | "disabled"; detail?: string }[];
  disclaimer: string;
};

export const ANALYSIS_DISCLAIMER =
  "Analyse préliminaire et indicative, fondée sur des données publiques modélisées à l'échelle du bâtiment ou du territoire. Elle ne remplace ni une visite, ni une expertise technique, ni une estimation professionnelle. Aucune garantie de confort acoustique, de valeur ou de rendement.";

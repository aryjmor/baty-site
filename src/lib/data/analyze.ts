import "server-only";
import { computeLivingScore } from "@/lib/scoring/engine";
import { ANALYSIS_DISCLAIMER, type AddressAnalysis } from "./analysis-types";
import { buildingProvider, heightProvider, lightProvider, natureProvider, noiseProvider, transportProvider, type Point } from "./providers";

export const liveDataEnabled = () => process.env.BATY_LIVE_DATA !== "0";

export async function analyzeAddress(input: Point & { label: string; featureId?: string }): Promise<AddressAnalysis> {
  const results = await Promise.all([
    noiseProvider(input),
    lightProvider(input),
    natureProvider(input),
    transportProvider(input),
    buildingProvider(input.featureId),
    heightProvider(input),
  ]);
  const indicators = results.flatMap((r) => r.indicators);
  const context = Object.assign({}, ...results.map((r) => r.context ?? {}));
  return {
    mode: "live",
    address: { label: input.label, lat: input.lat, lon: input.lon, e: input.e, n: input.n },
    generatedAt: new Date().toISOString(),
    living: computeLivingScore(indicators),
    context,
    providers: results.map((r) => r.status),
    disclaimer: ANALYSIS_DISCLAIMER,
  };
}

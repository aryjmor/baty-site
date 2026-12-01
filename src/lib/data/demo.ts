import { computeLivingScore } from "@/lib/scoring/engine";
import type { Indicator } from "@/lib/scoring/types";
import { ANALYSIS_DISCLAIMER, type AddressAnalysis } from "./analysis-types";

/**
 * DEMONSTRATION MODE — fictitious sample values, used only when live providers are
 * disabled or unreachable. Every surface rendering this data shows a visible
 * "Mode démonstration" label. These numbers describe no real address.
 */
const SRC = "Données d'exemple — mode démonstration";
const demoIndicators: Indicator[] = [
  { id: "noise.road.day", dimension: "silence", label: "Bruit routier, jour (Lr)", value: 52, unit: "dB(A)", source: SRC, verification: "estimated", confidence: "low" },
  { id: "noise.road.night", dimension: "silence", label: "Bruit routier, nuit (Lr)", value: 43, unit: "dB(A)", source: SRC, verification: "estimated", confidence: "low" },
  { id: "light.facade.best", dimension: "light", label: "Rayonnement annuel, façade la mieux exposée", value: 760, unit: "kWh/m²·an", source: SRC, verification: "estimated", confidence: "low", note: "Orientation SUD-OUEST (exemple)." },
  { id: "nature.water.walk", dimension: "nature", label: "Lac ou cours d'eau le plus proche", value: 6, unit: "min à pied", source: SRC, verification: "estimated", confidence: "low" },
  { id: "time.transport.class", dimension: "time", label: "Classe de desserte en transports publics", value: "B - bonne desserte", source: SRC, verification: "estimated", confidence: "low" },
  { id: "time.stop.walk", dimension: "time", label: "Arrêt le plus proche", value: 4, unit: "min à pied", source: SRC, verification: "estimated", confidence: "low" },
  { id: "comfort.period", dimension: "comfort", label: "Période de construction", value: 8021, source: SRC, verification: "estimated", confidence: "low", note: "2006–2010 (exemple)" },
];

export function demoAnalysis(label = "Adresse d'exemple, Genève"): AddressAnalysis {
  return {
    mode: "demo",
    address: { label, lat: 46.2044, lon: 6.1432, e: 2500000, n: 1118000 },
    generatedAt: new Date().toISOString(),
    living: computeLivingScore(demoIndicators),
    context: { commune: "Exemple", altitude: 410, lightOrientation: "SUD-OUEST", periodLabel: "2006–2010", stopName: "Arrêt d'exemple" },
    providers: [{ id: "demo", name: "Mode démonstration", status: "disabled", detail: "Fournisseurs de données non configurés ou injoignables" }],
    disclaimer: ANALYSIS_DISCLAIMER,
  };
}

# Living Score methodology (v 2026.11-v0.1)

Source of truth: `src/lib/scoring/config.ts` (thresholds) and `engine.ts` (logic). Public explanation: `/fr/methode`. Tests: `tests/scoring.test.ts`.

## Two distinct scores
- **BATY Living Score** — objective, identical for everyone. Mean of available dimension scores (equal weights by default, configurable). Shown only when ≥ 3 of 5 dimensions have data; otherwise "Données insuffisantes".
- **BATY Lifestyle Match** — personal: same dimension scores weighted by the user's priorities. Returned only when ≥ 60 % of the user's priority weight is covered by data. Never displayed as equivalent to the Living Score.

## Dimensions
| Dimension | Inputs | Normalisation (linear, clamped) | Confidence |
|---|---|---|---|
| Silence | Lr road day/night, rail day (dB(A)) | day 70 → 0, 45 → 100 (road ⊕ rail, energetic sum); night 60 → 0, 35 → 100; night weight 50 % | medium |
| Light | best façade irradiation (kWh/m²·an) | 300 → 0, 900 → 100 | medium |
| Nature | walking minutes to water / park / forest (80 m/min, straight line) | 20 min → 0, 3 min → 100 (best of available) | medium–low |
| Time | ARE class A–D; nearest stop minutes | A 100, B 80, C 60, D 40, none 20; stop 15 → 0, 2 → 100; mean | high / medium |
| Comfort | GWR period; heating energy | period table + energy adjustment (renewable +, fossil −) | low (proxy) |

## Rules
- Missing input → `score: null`, never a default. Missing items are listed per dimension.
- Every indicator carries source, URL, date, unit, confidence and `estimated | verified`.
- Outdoor estimates and indoor measurements are never merged.
- No guarantee of acoustic comfort, value, health outcomes or returns (disclaimer rendered with every result).

## Thresholds to validate with BATY advisors
The thresholds are reasoned starting points (OPB limit values for silence, BFE irradiation ranges for light), not calibrated. Calibrate on a sample of ~50 Geneva addresses with on-site visits before publicising scores, then bump `SCORING_VERSION`.

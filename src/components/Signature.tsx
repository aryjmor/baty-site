import { useId } from "react";
import type { Dimension } from "@/lib/scoring/types";
import { DIMENSIONS } from "@/lib/scoring/types";

/**
 * Profil BATY — the recurring signature.
 * Five vertical lines (Silence, Light, Nature, Time, Comfort) rising from a common ground
 * line, joined by a contour: half architectural section, half topographic profile.
 * - `values` 0–100 or null (null = "Données insuffisantes", drawn dashed at ground level).
 * - `revealed` progressively draws the first n dimensions (homepage narrative).
 */
type Props = {
  values: Partial<Record<Dimension, number | null>>;
  revealed?: number;
  labels?: boolean | "names";
  className?: string;
  title?: string;
  active?: Dimension | null;
};

const X = [20, 60, 100, 140, 180];
const NAMES = ["SILENCE", "LUMIÈRE", "NATURE", "TEMPS", "CONFORT"];
const BASE = 88;
const H = 72;

/** Smooth path through points (Catmull-Rom → cubic Bézier), tension 0.5. */
function smooth(p: { x: number; y: number }[]) {
  if (p.length < 2) return "";
  let d = `M${p[0]!.x} ${p[0]!.y.toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i]!, p1 = p[i]!, p2 = p[i + 1]!, p3 = p[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2.x} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export function Signature({ values, revealed = 5, labels = true, className, title = "Profil BATY", active = null }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pts = DIMENSIONS.map((d, i) => {
    const v = values[d];
    const shown = i < revealed;
    const y = shown && typeof v === "number" ? BASE - (Math.max(0, Math.min(100, v)) / 100) * H : BASE;
    return { d, i, v, shown, x: X[i]!, y };
  });
  const known = pts.filter((p) => p.shown && typeof p.v === "number");
  /** Contour at a given fraction of the height: the profile plus two lower "strata" echoes. */
  const layer = (k: number) => smooth([{ x: 0, y: BASE }, ...known.map((p) => ({ x: p.x, y: BASE - (BASE - p.y) * k })), { x: 200, y: BASE }]);
  const contour = known.length ? layer(1) : "";
  const area = contour ? `${contour} L200 ${BASE} L0 ${BASE} Z` : "";
  const desc = pts.map((p) => `${p.d}: ${p.shown ? (typeof p.v === "number" ? Math.round(p.v) : "données insuffisantes") : "—"}`).join(", ");
  return (
    <svg className={`signature ${className ?? ""}`} viewBox="0 0 200 104" role="img" aria-label={`${title} — ${desc}`}>
      <defs>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.16" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.02" />
        </linearGradient>
        <clipPath id={`c${uid}`}><path d={area || `M0 ${BASE}Z`} /></clipPath>
      </defs>
      {area && <path d={area} fill={`url(#g${uid})`} className="sig-area" />}
      {area && (
        <g clipPath={`url(#c${uid})`} className="sig-hatch">
          {Array.from({ length: 50 }, (_, i) => <line key={i} x1={i * 4 + 2} x2={i * 4 + 2} y1="0" y2={BASE} />)}
        </g>
      )}
      {known.length > 0 && [0.66, 0.33].map((k) => <path key={k} className="sig-strata" d={layer(k)} />)}
      <line className="sig-base" x1="0" x2="200" y1={BASE} y2={BASE} />
      {Array.from({ length: 21 }, (_, i) => <line key={i} className="sig-tick" x1={i * 10} x2={i * 10} y1={BASE} y2={BASE + (i % 5 === 0 ? 3 : 1.5)} />)}
      {contour && <path className="sig-contour" d={contour} pathLength={1} />}
      {pts.map((p) => {
        const missing = p.shown && typeof p.v !== "number";
        return (
          <g key={p.d} style={{ opacity: p.shown ? (active && active !== p.d ? 0.35 : 1) : 0.14 }}>
            <line className={`sig-line ${missing ? "sig-missing" : ""}`} x1={p.x} x2={p.x} y1={BASE} y2={missing ? BASE - 10 : p.shown ? p.y : BASE - 6} />
            {p.shown && !missing && <circle className={`sig-dot${active === p.d ? " is-active" : ""}`} cx={p.x} cy={p.y} r={active === p.d ? 3 : 2.2} />}
            {labels && <text x={p.x} y={101} textAnchor="middle">{labels === "names" ? NAMES[p.i] : String(p.i + 1).padStart(2, "0")}</text>}
          </g>
        );
      })}
    </svg>
  );
}

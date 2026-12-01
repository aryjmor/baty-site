import geo from "@/content/geo-geneva.json";
import { communes } from "@/content/communes";

/**
 * Cartographic plate of the Geneva basin, drawn from official geodata
 * (swissBOUNDARIES3D communes, swissTLM3D lake and rivers, OFT rail network).
 * Server-rendered SVG: the ~55 KB of geometry ships as HTML, never as JavaScript.
 * Interaction (selection) is handled by the client wrapper via data-slug attributes.
 */
const featured = new Map(communes.map((c) => [c.slug, c]));
const [E0, N0, E1, N1] = geo.bbox as [number, number, number, number];
const U = geo.metersPerUnit;
const W = geo.w, H = geo.h;
const x = (e: number) => (e - E0) / U;
const y = (n: number) => (N1 - n) / U;

/** Manual label nudges where the polygon centroid falls in the lake or collides. */
const nudge: Record<string, [number, number]> = { cologny: [4, -10], geneve: [-14, 4], versoix: [-10, 0], coppet: [-8, 0], nyon: [-6, 8], lancy: [-6, -4], vandoeuvres: [6, 6], "chene-bougeries": [4, 4], veyrier: [0, 6] };
/** Labels placed to the left of their point. */
const leftLabel = new Set(["cologny", "lancy", "geneve"]);

export function GeoMap() {
  const kmE = Array.from({ length: Math.floor((E1 - E0) / 5000) + 1 }, (_, i) => Math.ceil(E0 / 5000) * 5000 + i * 5000).filter((v) => v <= E1);
  const kmN = Array.from({ length: Math.floor((N1 - N0) / 5000) + 1 }, (_, i) => Math.ceil(N0 / 5000) * 5000 + i * 5000).filter((v) => v <= N1);
  return (
    <svg className="gm" viewBox={`-28 -28 ${W + 56} ${H + 56}`} role="img" aria-labelledby="gm-t gm-d">
      <title id="gm-t">Carte du bassin genevois</title>
      <desc id="gm-d">Communes genevoises et vaudoises, Léman, Rhône, Arve et réseau ferré, d&apos;après les données officielles de swisstopo.</desc>
      <defs>
        <pattern id="gm-hatch" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 2H4" className="gm-hatch-l" />
        </pattern>
        <pattern id="gm-fr" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V7" className="gm-fr-l" />
        </pattern>
        <clipPath id="gm-clip"><rect x="0" y="0" width={W} height={H} /></clipPath>
      </defs>

      {/* France (outside Swiss communes) */}
      <rect x="0" y="0" width={W} height={H} className="gm-fr" />
      <rect x="0" y="0" width={W} height={H} fill="url(#gm-fr)" />

      <g clipPath="url(#gm-clip)">
        {geo.communes.map((c) => (
          <path key={c.slug} d={c.d} className={`gm-c gm-c--${c.canton}`} data-slug={featured.has(c.slug) ? c.slug : undefined} data-featured={featured.has(c.slug) || undefined} fillRule="evenodd">
            <title>{c.name}</title>
          </path>
        ))}
        <path d={geo.lake} className="gm-lake" fillRule="evenodd" />
        <path d={geo.lake} className="gm-lake-hatch" fill="url(#gm-hatch)" fillRule="evenodd" />
        <path d={geo.rivers} className="gm-river" />
        <path d={geo.rail} className="gm-rail-b" />
        <path d={geo.rail} className="gm-rail" />
      </g>

      {/* Lake label */}
      <text className="gm-lake-t" x={470} y={420} transform="rotate(-52 470 420)">LÉMAN</text>
      <text className="gm-country" x={60} y={480}>FRANCE</text>
      <text className="gm-country" x={W - 30} y={790} textAnchor="end">FRANCE</text>

      {/* Featured communes */}
      {geo.communes.filter((c) => featured.has(c.slug)).map((c) => {
        const f = featured.get(c.slug)!;
        const [dx, dy] = nudge[c.slug] ?? [0, 0];
        const cx = c.cx + dx, cy = c.cy + dy;
        return (
          <g key={c.slug} className="gm-pt" data-slug={c.slug} data-published={f.published}>
            <circle cx={cx} cy={cy} r="3.2" />
            <text x={leftLabel.has(c.slug) ? cx - 7 : cx + 7} y={cy + 3.5} textAnchor={leftLabel.has(c.slug) ? "end" : "start"}>{f.name}</text>
          </g>
        );
      })}

      {/* Frame, LV95 kilometre ticks */}
      <rect x="0" y="0" width={W} height={H} className="gm-frame" />
      {kmE.map((e) => (
        <g key={e} className="gm-tick">
          <path d={`M${x(e)} 0v-6M${x(e)} ${H}v6`} />
          <text x={x(e)} y={-12} textAnchor="middle">{`${(e / 1000).toFixed(0)}`}</text>
        </g>
      ))}
      {kmN.map((n) => (
        <g key={n} className="gm-tick">
          <path d={`M0 ${y(n)}h-6M${W} ${y(n)}h6`} />
          <text x={-10} y={y(n) + 3} textAnchor="end" transform={`rotate(-90 -10 ${y(n)})`}>{`${(n / 1000).toFixed(0)}`}</text>
        </g>
      ))}

      {/* Scale bar 5 km + north arrow */}
      <g className="gm-scale" transform={`translate(24 ${H - 34})`}>
        <rect x="0" y="0" width={2500 / U} height="5" className="gm-scale-a" />
        <rect x={2500 / U} y="0" width={2500 / U} height="5" className="gm-scale-b" />
        <text x="0" y="-6">0</text>
        <text x={2500 / U} y="-6" textAnchor="middle">2,5</text>
        <text x={5000 / U} y="-6" textAnchor="middle">5 km</text>
      </g>
      <g className="gm-north" transform={`translate(${W - 34} 40)`}>
        <path d="M0 -18L7 8L0 3L-7 8Z" />
        <text y="24" textAnchor="middle">N</text>
      </g>
    </svg>
  );
}

export const GEO_SOURCE = geo.source;

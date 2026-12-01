import type { Dimension } from "@/lib/scoring/types";

/** Small technical diagrams — one visual explanation per dimension. Pure SVG, stroke 1. */
export function DimensionDiagram({ id }: { id: Dimension }) {
  const common = { viewBox: "0 0 240 120", className: "dim-diagram", "aria-hidden": true as const, fill: "none", stroke: "currentColor", strokeWidth: 1 };
  switch (id) {
    case "silence":
      return (
        <svg {...common}>
          <path d="M10 60h40" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${60 + i * 16} ${60 - (24 - i * 5)}q8 ${24 - i * 5} 0 ${(24 - i * 5) * 2}`} opacity={1 - i * 0.17} />)}
          <rect x="150" y="30" width="6" height="60" /><path d="M170 50q4 10 0 20" opacity=".5" /><rect x="190" y="38" width="40" height="44" />
          <text x="10" y="108" className="dg-t">EXT. 62 dB(A)</text><text x="186" y="108" className="dg-t">INT. ?</text>
        </svg>
      );
    case "light":
      return (
        <svg {...common}>
          <path d="M20 100h200" /><path d="M40 100a80 70 0 0 1 160 0" strokeDasharray="2 4" /><path d="M70 100a50 40 0 0 1 100 0" />
          <circle cx="120" cy="30" r="5" /><circle cx="120" cy="60" r="4" fill="currentColor" />
          <text x="150" y="28" className="dg-t">JUIN</text><text x="150" y="62" className="dg-t">DÉC.</text><text x="20" y="116" className="dg-t">E</text><text x="214" y="116" className="dg-t">O</text>
        </svg>
      );
    case "nature":
      return (
        <svg {...common}>
          {[14, 28, 42, 56].map((r, i) => <ellipse key={r} cx="80" cy="60" rx={r * 1.3} ry={r * 0.8} opacity={1 - i * 0.2} strokeDasharray={i === 3 ? "2 4" : undefined} />)}
          <circle cx="80" cy="60" r="2.5" fill="currentColor" /><path d="M150 20c20 20 40 10 70 30M150 95c30-10 50 5 70-5" />
          <text x="62" y="116" className="dg-t">04 MIN À PIED</text>
        </svg>
      );
    case "time":
      return (
        <svg {...common}>
          <circle cx="60" cy="60" r="42" /><path d="M60 18a42 42 0 0 1 36 63" strokeWidth="3" /><path d="M60 60V30M60 60l18 10" />
          <path d="M130 40h90M130 60h60M130 80h90" opacity=".5" /><path d="M130 40h55M130 60h33" strokeWidth="3" />
          <text x="130" y="108" className="dg-t">45 MIN → 25 MIN</text>
        </svg>
      );
    case "comfort":
      return (
        <svg {...common}>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={70 + i * 14} y="16" width={i === 1 ? 12 : 6} height="88" opacity={0.4 + i * 0.2} />)}
          <path d="M20 40h40M20 60h40M20 80h40" strokeDasharray="2 4" /><path d="M140 40h60M140 60h60M140 80h60" opacity=".35" />
          <text x="20" y="116" className="dg-t">EXT. 0 °C</text><text x="150" y="116" className="dg-t">INT. 21 °C</text>
        </svg>
      );
  }
}

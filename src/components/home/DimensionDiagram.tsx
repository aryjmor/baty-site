import type { Dimension } from "@/lib/scoring/types";

/**
 * One pictogram per dimension, drawn in a hairline register (single weight, single colour,
 * no tonal fades): quiet, architectural, closer to a hospitality pictogram than to a chart.
 */
export function DimensionDiagram({ id }: { id: Dimension }) {
  const common = { viewBox: "0 0 240 120", className: "dim-diagram", "aria-hidden": true as const, fill: "none", stroke: "currentColor", strokeWidth: 0.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const arc = (cx: number, cy: number, r: number) => `M${cx} ${cy - r}a${r} ${r} 0 0 1 0 ${2 * r}`;
  switch (id) {
    case "silence":
      return (
        <svg {...common}>
          <path d="M14 58h22" />
          {[8, 16, 24].map((r) => <path key={r} d={arc(38, 58, r)} />)}
          <path d="M118 30v56M122 30v56" />
          <path d={arc(124, 58, 7)} />
          <path d="M166 58l28-22 28 22M171 54v32h46V54M189 86V70h10v16" />
          <text x="14" y="108" className="dg-t">EXT. 62 dB(A)</text><text x="166" y="108" className="dg-t">INT. ?</text>
        </svg>
      );
    case "light":
      return (
        <svg {...common}>
          <path d="M16 92h208" />
          <path d="M36 92a84 64 0 0 1 168 0" />
          <path d="M72 92a48 30 0 0 1 96 0" strokeDasharray="1 4" />
          <circle cx="120" cy="28" r="5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = (a * Math.PI) / 180; return <path key={a} d={`M${120 + Math.cos(r) * 8} ${28 + Math.sin(r) * 8}L${120 + Math.cos(r) * 11} ${28 + Math.sin(r) * 11}`} />; })}
          <circle cx="120" cy="62" r="2" fill="currentColor" stroke="none" />
          <text x="140" y="31" className="dg-t">JUIN</text><text x="130" y="65" className="dg-t">DÉC.</text>
          <text x="16" y="108" className="dg-t">E</text><text x="218" y="108" className="dg-t">O</text>
        </svg>
      );
    case "nature":
      return (
        <svg {...common}>
          <path d="M20 90h200" />
          <path d="M30 90l12-10 12 10M33 88v-6" />
          <path d="M60 86c30-2 46-18 78-20s44-6 56-18" strokeDasharray="1 4" />
          <path d="M178 90V64M178 64m-14 0a14 16 0 1 0 28 0a14 16 0 1 0 -28 0" />
          <path d="M206 90V72M206 72m-9 0a9 11 0 1 0 18 0a9 11 0 1 0 -18 0" />
          <text x="20" y="108" className="dg-t">04 MIN À PIED</text>
        </svg>
      );
    case "time":
      return (
        <svg {...common}>
          <circle cx="58" cy="56" r="36" />
          {Array.from({ length: 12 }, (_, i) => { const r = (i * 30 * Math.PI) / 180; return <path key={i} d={`M${58 + Math.sin(r) * 32} ${56 - Math.cos(r) * 32}L${58 + Math.sin(r) * 36} ${56 - Math.cos(r) * 36}`} />; })}
          <path d="M58 56V32M58 56l13 8" />
          <path d="M58 14a42 42 0 0 1 36.4 63" />
          <path d="M134 44h86M134 40v8M220 40v8" />
          <path d="M134 70h48M134 66v8M182 66v8" />
          <text x="134" y="34" className="dg-t">45 MIN</text><text x="134" y="88" className="dg-t">25 MIN</text>
        </svg>
      );
    case "comfort":
      return (
        <svg {...common}>
          <path d="M104 16v80M136 16v80" />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M104 ${22 + i * 9}l32 6`} />)}
          <path d="M40 40v30M40 70m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
          <path d="M196 30v40M196 70m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
          <text x="20" y="108" className="dg-t">EXT. 0 °C</text><text x="172" y="108" className="dg-t">INT. 21 °C</text>
        </svg>
      );
  }
}

import type { Dimension } from "@/lib/scoring/types";

/**
 * One pictogram per dimension, in an architect's hairline (single weight, single colour,
 * no fill). Each drawing traces itself when it enters the screen, then keeps one quiet,
 * looping gesture: sound fading through the wall, the sun turning, trees in the wind,
 * the clock hand running, warmth rising inside. Pure SVG + CSS.
 */
type P = React.SVGProps<SVGPathElement>;
const D = ({ i = 0, ...p }: P & { i?: number }) => <path pathLength={1} className="dr" style={{ ["--i" as string]: i }} {...p} />;

export function DimensionDiagram({ id }: { id: Dimension }) {
  const common = { viewBox: "0 0 240 120", className: `dim-diagram dg-${id}`, "aria-hidden": true as const, fill: "none", stroke: "currentColor", strokeWidth: 0.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const arc = (cx: number, cy: number, r: number) => `M${cx} ${cy - r}a${r} ${r} 0 0 1 0 ${2 * r}`;
  const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  switch (id) {
    case "silence":
      return (
        <svg {...common}>
          <D d="M14 58h22" />
          <g className="lp-waves">{[8, 16, 24].map((r, k) => <D key={r} i={k + 1} d={arc(38, 58, r)} className="dr lp-wave" style={{ ["--i" as string]: k + 1, ["--k" as string]: k }} />)}</g>
          <D i={4} d="M118 30v56" /><D i={4} d="M122 30v56" />
          <D i={5} d={arc(124, 58, 7)} className="dr lp-hush" style={{ ["--i" as string]: 5 }} />
          <D i={6} d="M166 58l28-22 28 22" /><D i={7} d="M171 54v32h46V54" /><D i={8} d="M189 86V70h10v16" />
          <text x="14" y="108" className="dg-t">EXT. 62 dB(A)</text><text x="166" y="108" className="dg-t">INT. ?</text>
        </svg>
      );
    case "light":
      return (
        <svg {...common}>
          <D d="M16 92h208" />
          <D i={1} d="M36 92a84 64 0 0 1 168 0" />
          <path d="M72 92a48 30 0 0 1 96 0" strokeDasharray="1 4" className="fd" style={{ ["--i" as string]: 2 }} />
          <g className="lp-sun">
            <D i={3} d={circle(120, 28, 5)} />
            <g className="lp-rays">{[0, 45, 90, 135, 180, 225, 270, 315].map((a, k) => { const r = (a * Math.PI) / 180; return <D key={a} i={4 + k * 0.15} d={`M${120 + Math.cos(r) * 8} ${28 + Math.sin(r) * 8}L${120 + Math.cos(r) * 11} ${28 + Math.sin(r) * 11}`} />; })}</g>
          </g>
          <circle cx="120" cy="62" r="2" fill="currentColor" stroke="none" className="fd" style={{ ["--i" as string]: 5 }} />
          <text x="140" y="31" className="dg-t">JUIN</text><text x="130" y="65" className="dg-t">DÉC.</text>
          <text x="16" y="108" className="dg-t">E</text><text x="218" y="108" className="dg-t">O</text>
        </svg>
      );
    case "nature":
      return (
        <svg {...common}>
          <D d="M20 90h200" />
          <D i={1} d="M30 90l12-10 12 10" /><D i={1.5} d="M33 88v-6" />
          <path d="M60 86c30-2 46-18 78-20s44-6 56-18" strokeDasharray="1 4" className="fd lp-walk" style={{ ["--i" as string]: 2 }} />
          <g className="lp-tree" style={{ transformOrigin: "178px 90px" }}><D i={3} d="M178 90V64" /><D i={3.5} d={circle(178, 64, 14)} /></g>
          <g className="lp-tree lp-tree-b" style={{ transformOrigin: "206px 90px" }}><D i={4} d="M206 90V72" /><D i={4.5} d={circle(206, 72, 9)} /></g>
          <text x="20" y="108" className="dg-t">04 MIN À PIED</text>
        </svg>
      );
    case "time":
      return (
        <svg {...common}>
          <D d={circle(58, 56, 36)} />
          {Array.from({ length: 12 }, (_, k) => { const r = (k * 30 * Math.PI) / 180; return <D key={k} i={1 + k * 0.1} d={`M${58 + Math.sin(r) * 32} ${56 - Math.cos(r) * 32}L${58 + Math.sin(r) * 36} ${56 - Math.cos(r) * 36}`} />; })}
          <D i={2.5} d="M58 56l13 8" />
          <g className="lp-hand" style={{ transformOrigin: "58px 56px" }}><D i={2.5} d="M58 56V30" /></g>
          <D i={3} d="M58 14a42 42 0 0 1 36.4 63" />
          <D i={3.5} d="M134 44h86M134 40v8M220 40v8" />
          <D i={4} d="M134 70h48M134 66v8M182 66v8" />
          <text x="134" y="34" className="dg-t">45 MIN</text><text x="134" y="88" className="dg-t">25 MIN</text>
        </svg>
      );
    case "comfort":
      return (
        <svg {...common}>
          <D d="M104 16v80" /><D d="M136 16v80" />
          {Array.from({ length: 9 }, (_, k) => <D key={k} i={1 + k * 0.12} d={`M104 ${22 + k * 9}l32 6`} />)}
          <D i={2.5} d="M40 40v26" /><D i={2.5} d={circle(40, 70, 4)} />
          <D i={3} d="M196 26v40" /><D i={3} d={circle(196, 70, 4)} />
          <g className="lp-warm">{[0, 1, 2].map((k) => <path key={k} d={`M${172 + k * 10} 58c-3-5 3-9 0-14`} className="lp-heat" style={{ ["--k" as string]: k }} />)}</g>
          <text x="20" y="108" className="dg-t">EXT. 0 °C</text><text x="172" y="108" className="dg-t">INT. 21 °C</text>
        </svg>
      );
  }
}

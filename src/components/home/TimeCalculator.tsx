"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { href } from "@/i18n/config";
import { Img } from "../Img";

/** Deterministic Swiss formatting (1'533,4) — identical on server and client. */
export function fmtNum(n: number, decimals = 0) {
  const [i, d] = n.toFixed(decimals).split(".");
  return i!.replace(/\B(?=(\d{3})+(?!\d))/g, "'") + (d ? "," + d : "");
}

/** Animated tabular number (respects reduced motion). */
function Count({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600;
    const start = performance.now(), a = from.current, b = value;
    let raf = 0;
    const tick = (t: number) => {
      const p = dur ? Math.min(1, (t - start) / dur) : 1, e = 1 - Math.pow(1 - p, 3);
      setShown(a + (b - a) * e);
      if (p < 1) raf = requestAnimationFrame(tick); else from.current = b;
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); from.current = b; };
  }, [value]);
  return <>{fmtNum(shown, decimals)}</>;
}

export function annualHours(oneWayMin: number, days: number, weeks: number) {
  return (oneWayMin * 2 * days * weeks) / 60;
}

function Slider({ id, label, v, set, min, max, step = 1, unit }: { id: string; label: string; v: number; set: (n: number) => void; min: number; max: number; step?: number; unit: string }) {
  return (
    <div className="calc-field">
      <div className="between"><label htmlFor={id}>{label}</label><output htmlFor={id} className="num calc-out">{v} {unit}</output></div>
      <input id={id} type="range" className="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} />
    </div>
  )
}

export function TimeCalculator() {
  const [saved, setSaved] = useState(20);
  const [days, setDays] = useState(5);
  const WEEKS = 46;
  const hours = annualHours(saved, days, WEEKS);
  const dayEq = hours / 24;
  return (
    <section id="temps" className="section env-limestone time2" data-chapter="04 / 10 · Le temps" data-tone="light" aria-labelledby="time-title">
      <div className="wrap">
        <div className="time2-head">
          <p className="chapter" data-reveal=""><b>04</b><span className="ch-of">/ 10</span><span className="ch-dot">·</span>Le temps</p>
          <h2 id="time-title" className="h2" data-reveal="">Et si votre adresse <span className="accent">vous rendait du temps ?</span></h2>
        </div>

        <div className="time2-grid">
          <div className="time2-result" aria-live="polite">
            <p className="time2-big num"><Count value={Math.round(hours)} /><span> heures.</span></p>
            <p className="time2-sub">De temps retrouvé chaque année.</p>
            <p className="lead">L&apos;équivalent de <b className="num"><Count value={dayEq} decimals={1} /></b> journées entières pour votre famille, vos passions et vous-même. Sur dix ans : <b className="num"><Count value={Math.round(hours * 10)} /></b> heures.</p>
            <div className="time2-days" aria-hidden="true">
              {Array.from({ length: 14 }, (_, i) => (
                <i key={i} style={{ ["--f" as string]: Math.max(0, Math.min(1, dayEq - i)) }} />
              ))}
            </div>
            <p className="mono muted">Une case = une journée de 24 heures</p>
          </div>

          <div className="time2-controls">
            <Slider id="cs" label="Temps économisé par trajet" v={saved} set={setSaved} min={5} max={60} unit="min" />
            <Slider id="cd" label="Jours de déplacement par semaine" v={days} set={setDays} min={1} max={7} unit="j" />
            <p className="small muted">Simulation sur {WEEKS} semaines, avec un aller-retour quotidien. Scénario hypothétique, pas une estimation de trajet réel.</p>
            <Link href={href("match")} className="btn">Trouver mon lieu de vie <span className="arrow">→</span></Link>
            <p className="small muted">BATY calcule ensuite vos trajets réels, porte à porte, vers vos propres destinations.</p>
          </div>

          <Img k="pathWide" className="time2-img" ratio="21 / 9" sizes="100vw" caption="Le temps retrouvé" />
        </div>
      </div>
    </section>
  );
}

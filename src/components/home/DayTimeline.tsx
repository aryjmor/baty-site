"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { large, type ImageKey } from "@/content/images";

const moments: { t: string; title: string; text: string; metric: string; img: ImageKey; tone: string }[] = [
  { t: "06:45", title: "La lumière naturelle vous réveille.", text: "Le soleil entre par l'est dans la cuisine. Vous n'allumez pas la lumière.", metric: "Lumière · façade est", img: "interior6", tone: "dawn" },
  { t: "08:10", title: "L'école est au bout du chemin.", text: "Quelques minutes à pied, sur un trottoir à l'écart de la route.", metric: "Temps · à pied", img: "path2", tone: "morning" },
  { t: "09:00", title: "La ville reste à portée.", text: "Le train part régulièrement. Vous lisez pendant le trajet.", metric: "Temps · porte-à-porte", img: "path4", tone: "day" },
  { t: "17:45", title: "Vous êtes déjà dehors.", text: "La rive est à quelques minutes. Il reste une heure de jour.", metric: "Nature · accès à pied", img: "lake2", tone: "afternoon" },
  { t: "20:30", title: "La maison s'éclaire doucement.", text: "La pierre a gardé la chaleur de la journée.", metric: "Confort · bâtiment", img: "dusk2", tone: "dusk" },
  { t: "23:00", title: "Le calme retrouve sa place.", text: "Côté jardin, la chambre reste loin du bruit de la route.", metric: "Silence · nuit", img: "dusk4", tone: "night" },
];
const DUR = 6500;

/**
 * 07 — A day in your future life. One cinematic stage (no scroll pinning, native scroll):
 * crossfading photographs whose light evolves from dawn to night, an oversized clock and a
 * timeline of six moments at the bottom. Advances by itself only while visible, pauses on
 * hover/focus, never under reduced motion. Every moment is also listed as plain text.
 */
export function DayTimeline() {
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(false);
  const [hold, setHold] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setRun(!!e?.isIntersecting), { threshold: 0.45 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!run || hold) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % moments.length), DUR);
    return () => clearTimeout(id);
  }, [run, hold, active]);
  const m = moments[active]!;
  return (
    <section ref={ref} className="day2 dark" data-chapter="07 / 10 · Une journée" data-tone="dark" data-time={m.tone} aria-labelledby="day-title"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="day2-stage">
        {moments.map((x, i) => {
          const im = large(x.img);
          return (
            <div key={x.t} className="day2-frame" data-on={i === active} aria-hidden="true">
              <Image src={im.src} alt="" fill sizes="100vw" loading="eager" quality={85} />
            </div>
          );
        })}
        <span className="day2-veil" />

        <div className="wrap day2-top">
          <p className="chapter"><b>07</b><span className="ch-of">/ 10</span><span className="ch-dot">·</span>Une journée</p>
          <h2 id="day-title" className="day2-h">Imaginez <span className="accent">une journée ici.</span></h2>
        </div>

        <div className="wrap day2-body" aria-live="polite" key={m.t}>
          <p className="day2-clock num">{m.t}</p>
          <div className="day2-copy">
            <p className="day2-title">{m.title}</p>
            <p className="day2-text">{m.text}</p>
            <p className="mono day2-metric"><span className="tick" />{m.metric}</p>
          </div>
        </div>

        <div className="day2-bar">
          <div className="wrap day2-tabs" role="tablist" aria-label="Moments de la journée">
            {moments.map((x, i) => (
              <button key={x.t} role="tab" aria-selected={i === active} className="day2-tab" onClick={() => setActive(i)} style={{ ["--dur" as string]: `${DUR}ms` }} data-run={run && !hold ? "" : undefined}>
                <span className="num">{x.t}</span>
                <span className="day2-tab-n">{x.metric.split(" · ")[0]}</span>
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
          <p className="wrap mono day2-note">Ce que BATY vérifie pour chaque adresse</p>
        </div>
      </div>

      <ol className="sr-only">
        {moments.map((x) => <li key={x.t}>{x.t} — {x.title} {x.text}</li>)}
      </ol>
    </section>
  );
}

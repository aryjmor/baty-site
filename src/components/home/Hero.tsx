import Link from "next/link";
import { href } from "@/i18n/config";
import { HeroVideo, HERO_POSTER } from "./HeroVideo";

/**
 * 00 — Arrival. One film (poster first), one promise, one action. The architecture keeps its own
 * light (the veil only darkens the lower-left corner where the text sits); everything
 * explanatory is left to the chapters that follow. CSS-only entrance, no JS for the LCP.
 */
export function Hero() {
  return (
    <section className="hero2 dark" data-hero="" data-chapter="00 / 10 · Arrivée" data-tone="dark" aria-labelledby="hero-title">
      <div className="hero2-media" aria-hidden="true">
        <div className="hero2-frame">
          {/* eslint-disable-next-line @next/next/no-img-element -- poster doubles as LCP image, same file as the video poster */}
          <img src={HERO_POSTER} alt="" className="hero2-poster" fetchPriority="high" />
          <HeroVideo />
        </div>
        <span className="hero2-veil" />
      </div>

      <div className="wrap hero2-inner">
        <h1 id="hero-title" className="hero2-title">
          <span className="hl"><span style={{ ["--d" as string]: "0.35s" }}>Nous mesurons</span></span>
          <span className="hl"><span style={{ ["--d" as string]: "0.43s" }}>ce qui fait qu’un lieu</span></span>
          <span className="hl"><span style={{ ["--d" as string]: "0.51s" }} className="accent">vaut la peine d’y vivre.</span></span>
        </h1>
        <div className="hero2-foot hero-in" style={{ ["--d" as string]: "0.9s" }}>
          <p className="hero2-lead">BATY analyse les lieux au-delà des mètres carrés pour vous aider à trouver un bien réellement adapté à votre vie.</p>
          <div className="hero2-actions">
            <Link href={href("match")} className="btn">Trouver mon lieu de vie <span className="arrow">→</span></Link>
            <Link href={href("analysis")} className="btn btn-ghost hero2-second">Analyser une adresse</Link>
          </div>
        </div>
      </div>

      <p className="hero2-credit mono" aria-hidden="true">Lavaux · Genève</p>
    </section>
  );
}

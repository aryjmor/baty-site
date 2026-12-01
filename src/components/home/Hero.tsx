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
      <div className="hero2-media">
        <div className="hero2-frame">
          {/* eslint-disable-next-line @next/next/no-img-element -- poster doubles as LCP image, same file as the video poster */}
          <img src={HERO_POSTER} alt="" className="hero2-poster" fetchPriority="high" />
          <HeroVideo />
        </div>
        <span className="hero2-veil" />
      </div>

      <div className="wrap hero2-inner">
        <p className="hero2-sig mono hero-in" style={{ ["--d" as string]: "0.2s" }} lang="en">We measure what makes a place worth living in.</p>
        <h1 id="hero-title" className="hero2-title">
          <span className="hl"><span style={{ ["--d" as string]: "0.35s" }}>Nous trouvons</span></span>{" "}
          <span className="hl"><span style={{ ["--d" as string]: "0.43s" }} className="accent">les lieux qui</span></span>{" "}
          <span className="hl"><span style={{ ["--d" as string]: "0.51s" }} className="accent">vous ressemblent.</span></span>
        </h1>
        <div className="hero2-foot hero-in" style={{ ["--d" as string]: "0.9s" }}>
          <p className="hero2-lead"><strong>Votre conseiller immobilier indépendant à Genève.</strong> Nous recherchons, analysons et sélectionnons les biens qui correspondent réellement à votre mode de vie.</p>
          <div className="hero2-actions">
            <Link href={href("match")} className="btn">Démarrer ma recherche <span className="arrow">→</span></Link>
            <Link href={href("analysis")} className="btn btn-ghost hero2-second">Analyser une adresse</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

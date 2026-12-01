import Image from "next/image";
import { dimensions } from "@/content/dimensions";
import { large } from "@/content/images";
import { Signature } from "../Signature";
import { DimensionDiagram } from "./DimensionDiagram";

const DEMO = { silence: 84, light: 78, nature: 90, time: 56, comfort: 74 };

/**
 * 02 — Five dimensions as five editorial spreads. Each one opens with a question the
 * buyer actually asks, a large photograph revealed by a mask, one oversized figure and a
 * diagram drawn in its own visual language. The Profil BATY builds one line per spread.
 * Server-rendered: no tabs to click, every dimension is readable and indexable.
 */
export function Dimensions() {
  return (
    <section id="dimensions" className="section env-paper dims2" data-chapter="02 / 10 · Cinq dimensions" data-tone="light" aria-labelledby="dims-title">
      <div className="wrap">
        <div className="dims2-head">
          <p className="chapter" data-reveal=""><b>02</b><span className="ch-of">/ 10</span><span className="ch-dot">·</span>Cinq dimensions</p>
          <h2 id="dims-title" className="h2" data-reveal="">Cinq questions que <span className="accent">l&apos;annonce ne pose jamais.</span></h2>
          <p className="lead muted" data-reveal="">Silence, lumière, nature, temps, confort. Ensemble, elles décrivent votre quotidien bien mieux qu&apos;un nombre de pièces.</p>
        </div>

        <ol className="dims2-list">
          {dimensions.map((d, i) => {
            const img = large(d.image);
            return (
              <li key={d.id} id={`dim-${d.id}`} className={`spread spread-${d.id}${i % 2 ? " is-flip" : ""}`} aria-labelledby={`dq-${d.id}`}>
                <figure className="spread-fig" data-mask="">
                  <div className="spread-frame">
                    <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 1000px) 55vw, 100vw" />
                  </div>
                  <figcaption className="spread-cap mono"><span>{d.annotation}</span><span>{d.sources}</span></figcaption>
                </figure>

                <div className="spread-text">
                  <p className="spread-k mono"><span>{d.n}</span> {d.name}</p>
                  <h3 id={`dq-${d.id}`} className="spread-q" data-reveal="">{d.question}</h3>
                  <p className="prose" data-reveal="">{d.body}</p>
                  <div className="spread-fact" data-reveal="">
                    <span className={`spread-v num${/^[0-9]/.test(d.example.value) ? "" : " is-word"}`}>{d.example.value}</span>
                    <span className="mono muted">{d.example.unit}<br />{d.example.caption}</span>
                  </div>
                  <div className="spread-diag" data-reveal=""><DimensionDiagram id={d.id} /></div>
                  <details className="spread-more">
                    <summary className="mono">Détails de la mesure <span aria-hidden="true">+</span></summary>
                    <dl className="spread-meta">
                    <div><dt className="mono muted">Ce que nous mesurons</dt><dd className="small">{d.measure}</dd></div>
                    <div><dt className="mono muted">À distinguer</dt><dd className="small">{d.distinction}</dd></div>
                    <div><dt className="mono muted">Sources</dt><dd className="small">{d.sources}</dd></div>
                    </dl>
                  </details>
                  <div className="spread-sig" aria-hidden="true">
                    <Signature values={DEMO} revealed={i + 1} active={d.id} />
                    <span className="mono muted">Profil BATY · {i + 1}/5</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

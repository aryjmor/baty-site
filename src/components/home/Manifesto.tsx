import Image from "next/image";
import Link from "next/link";
import { images, type ImageKey } from "@/content/images";
import { href } from "@/i18n/config";

/** Small inline photograph set in the line of text — all the same size, revealed by a crop. */
const Inline = ({ k, d }: { k: ImageKey; d: number }) => {
  const i = images[k];
  return (
    <span className="inline-img" data-mask="" style={{ ["--d" as string]: `${d}s` }}>
      <Image src={i.src} alt="" width={i.width} height={i.height} sizes="12rem" />
    </span>
  );
};

/** Listing facts vs. lived facts — the commercial problem BATY solves. All values illustrative. */
const rows = [
  { listing: "4,5 pièces · 118 m²", lived: "Chambres côté boulevard", metric: "52 dB(A) la nuit" },
  { listing: "Lumineux, traversant", lived: "Séjour orienté nord-est", metric: "Soleil d'hiver : 2 h" },
  { listing: "Proche de toutes commodités", lived: "École à 14 minutes à pied", metric: "Trajet quotidien : 41 min" },
  { listing: "Immeuble de standing", lived: "Chauffage au mazout, 1972", metric: "Rénovation à prévoir" },
];

export function Manifesto() {
  return (
    <section className="section env-limestone manifesto2" data-chapter="01 / 10 · Le manifeste" data-tone="light" data-profile="0" aria-labelledby="manifesto-title">
      <div className="wrap">
        <p className="chapter" data-reveal=""><b>01</b><span className="ch-of">/ 10</span><span className="ch-dot">·</span>Le manifeste</p>
        <h2 id="manifesto-title" className="manifesto2-title" data-reveal="">
          Les mètres carrés <Inline k="interior1" d={0.15} /> ne racontent pas <Inline k="path1" d={0.3} /> toute <span className="accent">l&apos;histoire.</span> <Inline k="lake2" d={0.45} />
        </h2>

        <div className="manifesto2-grid">
          <p className="lead manifesto2-body" data-reveal="">Une maison est plus qu&apos;un lieu. C&apos;est la façon dont vous dormez, dont vous vous réveillez, le temps qu&apos;il vous reste le soir. Pourtant, une annonce ne décrit presque jamais ce qui fera votre quotidien.</p>

          <div className="ledger" data-reveal="">
            <div className="ledger-h mono"><span>Ce que dit l&apos;annonce</span><span>Ce que vous vivrez</span><span>Ce que BATY lit</span></div>
            {rows.map((r, i) => (
              <div key={r.listing} className="ledger-r" style={{ ["--d" as string]: `${i * 0.08}s` }}>
                <span className="ledger-l"><s>{r.listing}</s></span>
                <span className="ledger-v">{r.lived}</span>
                <span className="ledger-m">{r.metric}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="manifesto2-close">
          <p className="h2" data-reveal="">Nous mesurons ce qui change <span className="accent">réellement votre quotidien.</span></p>
          <Link href={href("analysis")} className="link link-arrow" data-reveal="">Voir ce que révèle une adresse →</Link>
          <p className="mono muted" data-reveal="">Conseil immobilier indépendant, côté acquéreur · Genève & Suisse romande</p>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { href } from "@/i18n/config";
import { Img } from "../Img";

export const methodSteps = [
  { n: "01", t: "Comprendre", p: "Nous comprenons la vie que vous souhaitez mener.", d: "Votre mode de vie, votre budget, vos priorités. Ce qui doit être là le premier matin, et ce qui peut attendre." },
  { n: "02", t: "Identifier", p: "Nous identifions les lieux qui vous correspondent.", d: "Les secteurs qui vous correspondent, puis les opportunités — y compris celles qui ne sont pas publiées." },
  { n: "03", t: "Analyser", p: "Nous étudions ce que les annonces ne vous disent pas.", d: "Chaque bien est lu à travers les données environnementales, architecturales et immobilières disponibles." },
  { n: "04", t: "Conseiller", p: "Nous vous aidons à prendre une décision éclairée.", d: "Une recommandation argumentée, un avis sur le prix demandé, puis un accompagnement dans la négociation." },
  { n: "05", t: "Acquérir", p: "Nous vous accompagnons jusqu'à votre futur chez-vous.", d: "La coordination avec les notaires, banques, architectes et experts indépendants jusqu'à la signature." },
];

export function Method() {
  return (
    <section className="section env-limestone method2" data-chapter="08 / 10 · La méthode" data-tone="light" aria-labelledby="method-title">
      <div className="wrap">
        <div className="method2-head">
          <p className="chapter" data-reveal=""><b>08</b><span className="ch-of">/ 10</span><span className="ch-dot">·</span>La méthode BATY</p>
          <h2 id="method-title" className="h2" data-reveal="">Cinq étapes, <span className="accent">une seule promesse :</span> vous aider à bien choisir.</h2>
        </div>
        <ol className="method2-steps">
          {methodSteps.map((s, i) => (
            <li key={s.n} className="mrow" data-reveal="" style={{ ["--d" as string]: `${i * 0.06}s` }}>
              <span className="mono mrow-n">{s.n}</span>
              <h3 className="mrow-t">{s.t}</h3>
              <p className="mrow-p">{s.p}</p>
              <p className="small muted mrow-d">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="method2-foot">
          <Img k="stoneWide" className="method2-img" ratio="16 / 9" sizes="(min-width: 1000px) 50vw, 92vw" caption="Pierre et bois" />
          <div className="stack">
            <p className="h3">Un conseil indépendant, côté acquéreur.</p>
            <p className="lead muted">Nous ne représentons pas le vendeur. Notre travail est de vous aider à décider, puis à acheter dans de bonnes conditions.</p>
            <div className="row">
              <Link href={href("advisory")} className="btn">Découvrir BATY Advisory <span className="arrow">→</span></Link>
              <Link href={href("contact")} className="btn btn-ghost">Prendre rendez-vous</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

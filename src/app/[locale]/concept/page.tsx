import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Img } from "@/components/Img";
import { Signature } from "@/components/Signature";
import { dimensions } from "@/content/dimensions";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Le concept : l'immobilier à la mesure de votre vie", description: "Silence, lumière, nature, temps, confort : cinq dimensions pour choisir un bien selon la vie qu'il permet, et quatre façons de travailler avec BATY.", path: "/fr/concept" });

const units = [
  { n: "01", name: "BATY Intelligence", text: "Une lecture claire de n'importe quelle adresse suisse, à partir de données publiques officielles.", href: href("intelligence"), status: "Disponible", live: true },
  { n: "02", name: "BATY Advisory", text: "Un conseil indépendant côté acquéreur, de la définition du projet jusqu'à l'acte.", href: href("advisory"), status: "Disponible", live: true },
  { n: "03", name: "BATY Collection", text: "Une sélection éditoriale de lieux remarquables, chacun expliqué par sa méthode.", href: href("collection"), status: "En constitution", live: true },
  { n: "04", name: "BATY Homes", text: "Des logements conçus avec des partenaires architectes et constructeurs autour d'objectifs de qualité de vie mesurables.", href: null, status: "Perspective — pas encore une offre", live: false },
];

export default function Page() {
  return (
    <>
      <PageHero chapter="01 Le concept" title={<>L&apos;immobilier, <span className="accent">à la mesure</span> de votre vie.</>} lead="Un bien n'est pas seulement un actif financier. C'est l'endroit où vous passerez des milliers de jours." crumbs={[{ name: "Le concept", path: "/fr/concept" }]} />
      <section className="section env-limestone">
        <div className="wrap page-grid">
          <Img k="interiorWide" className="page-aside" sizes="(min-width: 1100px) 30vw, 92vw" caption />
          <div className="stack" style={{ ["--stack" as string]: "1.25rem" }}>
            <p className="h2">Une maison est plus qu&apos;un lieu.</p>
            {["C'est la façon dont vous dormez.", "Dont vous vous réveillez.", "Le temps qu'il vous reste.", "Ce que vous voyez par la fenêtre.", "Ce que vous ressentez en rentrant."].map((l, i) => <p key={l} className="h3" data-reveal="" style={{ ["--d" as string]: `${i * 0.06}s` }}>{l}</p>)}
            <p className="lead muted" style={{ marginTop: "2rem" }}>L&apos;immobilier traditionnel compte les mètres carrés, les chambres, le prix. BATY ajoute une autre dimension : ce que ce lieu changera réellement à votre quotidien — et le traduit en informations compréhensibles et utiles.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="chapter"><b>A</b><span className="ch-dot">·</span>Cinq dimensions</p>
          <div className="cards-2 cards-3" style={{ marginTop: "2.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(14rem, 1fr))" }}>
            {dimensions.map((d) => <div key={d.id} className="card"><p className="mono muted">{d.n}</p><h2 className="h3">{d.name}</h2><p className="accent lead">{d.question}</p><p className="small muted">{d.measure}</p></div>)}
          </div>
          <div style={{ maxWidth: "22rem", marginTop: "3rem", color: "var(--forest)" }}><Signature values={{ silence: 70, light: 85, nature: 62, time: 90, comfort: 66 }} title="Profil BATY" /><p className="mono muted" style={{ marginTop: "0.5rem" }}>Le Profil BATY — signature des cinq dimensions</p></div>
        </div>
      </section>
      <section className="section dark" aria-labelledby="offres-title">
        <div className="wrap">
          <p className="chapter"><b>B</b><span className="ch-dot">·</span>Les offres</p>
          <h2 id="offres-title" className="h2 offers-title">Quatre façons de <span className="accent">travailler avec BATY.</span></h2>
          <ul className="offers">
            {units.map((u) => {
              const body = (
                <>
                  <span className="mono offer-n">{u.n}</span>
                  <span className="offer-name">{u.name}</span>
                  <span className="offer-text">{u.text}</span>
                  <span className="offer-meta">
                    <span className="mono offer-status"><i aria-hidden="true" />{u.status}</span>
                    {u.href && <span className="offer-arrow" aria-hidden="true">→</span>}
                  </span>
                </>
              );
              return (
                <li key={u.n} className="offer" data-live={u.live}>
                  {u.href ? <Link href={u.href} className="offer-row">{body}</Link> : <div className="offer-row">{body}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

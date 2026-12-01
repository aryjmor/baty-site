import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Img } from "@/components/Img";
import { Signature } from "@/components/Signature";
import { dimensions } from "@/content/dimensions";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { services } from "@/content/services";

export const metadata = pageMeta({ title: "Notre approche : l'immobilier à la mesure de votre vie", description: "Silence, lumière, nature, temps, confort : comment BATY choisit un bien selon la vie qu'il permet, et trois façons de travailler avec nous à Genève.", path: "/fr/concept" });

const units = services.map((x, i) => ({ n: `0${i + 1}`, name: `BATY ${x.label}`, text: `${x.situation} ${x.promise}`, href: `${href("services")}#${x.id}`, status: x.price, live: true }));

export default function Page() {
  return (
    <>
      <PageHero chapter="01 Notre approche" title={<>L&apos;immobilier, <span className="accent">à la mesure</span> de votre vie.</>} lead="Un bien n'est pas seulement un actif financier. C'est l'endroit où vous passerez des milliers de jours." crumbs={[{ name: "Notre approche", path: "/fr/concept" }]} />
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
          <h2 id="offres-title" className="h2 offers-title">Trois façons de <span className="accent">travailler avec BATY.</span></h2>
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

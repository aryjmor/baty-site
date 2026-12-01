import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Signature } from "@/components/Signature";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";

/**
 * Sample BATY Expertise report (audit P1). Entirely illustrative: fictitious address,
 * example values, no measurement. Not indexed. Shows the structure and tone of a real report.
 */
export const metadata = pageMeta({
  title: "Exemple de rapport BATY (illustratif)",
  description: "La structure d'une analyse BATY avant l'offre : environnement, bâtiment, cadre juridique, prix et recommandation. Exemple illustratif, valeurs fictives.",
  path: "/fr/exemple-rapport",
  noindex: true,
});

const VALUES = { silence: 62, light: 81, nature: 74, time: 68, comfort: 55 };

const DIMS = [
  { k: "Silence", v: "Exposition modélisée : 58 dB(A) de jour, 49 dB(A) de nuit, façade rue. Chambres côté cour.", src: "OFEV — sonBASE", open: "Mesure intérieure fenêtres fermées, à 22 h, lors de la visite." },
  { k: "Lumière", v: "Séjour orienté sud-ouest, 3e étage, dégagement ouvert sur 40 m.", src: "OFEN — potentiel solaire des façades", open: "Ombre portée de l'immeuble voisin en décembre." },
  { k: "Nature", v: "Parc public à 4 minutes à pied, rives à 12 minutes.", src: "swisstopo — swissTLM3D", open: "—" },
  { k: "Temps", v: "Desserte de bonne qualité ; 21 minutes porte-à-porte vers le lieu de travail indiqué, à 8 h.", src: "ARE — classes de desserte ; horaires OFT", open: "Trajet scolaire à confirmer selon l'établissement choisi." },
  { k: "Confort", v: "Immeuble de 1968, chauffage à distance, fenêtres remplacées en 2012.", src: "OFS — RegBL ; documents du vendeur", open: "État de la toiture et de la façade : expert indépendant recommandé." },
];

export default function Page() {
  return (
    <>
      <PageHero chapter="02 Exemple de rapport" title={<>Exemple de rapport <span className="accent">BATY Expertise.</span></>} lead="Voici la structure d'une analyse remise avant une offre d'achat." crumbs={[{ name: "Nos services", path: "/fr/services" }, { name: "Exemple de rapport", path: "/fr/exemple-rapport" }]}>
        <p className="notice" role="note"><strong>Exemple illustratif.</strong> Adresse fictive, valeurs d&apos;exemple : rien n&apos;a été mesuré. Un vrai rapport porte sur votre bien, cite ses sources et indique toujours ce qui reste à vérifier.</p>
      </PageHero>

      <section className="section-tight">
        <div className="wrap rep">
          <header className="rep-head">
            <div>
              <p className="mono muted">Bien analysé · exemple</p>
              <p className="h3">Appartement de 4,5 pièces, 3e étage — « Rue de l&apos;Exemple 12 », Genève</p>
            </div>
            <div className="rep-sig"><Signature values={VALUES} labels="names" title="Profil BATY d'exemple" /></div>
          </header>

          <div className="rep-block">
            <h2 className="rep-h"><span className="mono">01</span> Synthèse</h2>
            <p className="lead">Un bien lumineux et bien desservi, dont le principal point d&apos;attention est le bruit côté rue. Le bâtiment demande un avis d&apos;expert sur la toiture avant l&apos;offre.</p>
          </div>

          <div className="rep-block">
            <h2 className="rep-h"><span className="mono">02</span> Environnement — cinq dimensions</h2>
            <table className="table rep-table">
              <thead><tr><th>Dimension</th><th>Constat</th><th>Source</th><th>Reste à vérifier</th></tr></thead>
              <tbody>{DIMS.map((d) => <tr key={d.k}><td>{d.k}</td><td>{d.v}</td><td className="muted small">{d.src}</td><td className="muted small">{d.open}</td></tr>)}</tbody>
            </table>
          </div>

          <div className="rep-block rep-2">
            <div>
              <h2 className="rep-h"><span className="mono">03</span> Bâtiment</h2>
              <ul><li>Époque, énergie, enveloppe et travaux votés ou à prévoir</li><li>Lecture des procès-verbaux de copropriété disponibles</li><li>Expert indépendant lorsque l&apos;état le justifie</li></ul>
            </div>
            <div>
              <h2 className="rep-h"><span className="mono">04</span> Cadre juridique</h2>
              <ul><li>Extrait du registre foncier et servitudes</li><li>Règlement de PPE et charges</li><li>Ce qu&apos;il faut faire confirmer par le notaire</li></ul>
            </div>
          </div>

          <div className="rep-block">
            <h2 className="rep-h"><span className="mono">05</span> Prix et recommandation</h2>
            <p>Une lecture argumentée du prix demandé au regard du bien, de son état et de son environnement, puis une recommandation écrite : <strong>acheter, négocier ou renoncer</strong>, avec les éléments qui la justifient.</p>
          </div>

          <div className="row">
            <Link href={href("contact")} className="btn">Demander une analyse <span className="arrow">→</span></Link>
            <Link href={href("services")} className="btn btn-ghost">Voir nos services</Link>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Signature } from "@/components/Signature";
import { methodSteps } from "@/components/home/Method";
import { JsonLd } from "@/components/JsonLd";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { scoringConfig as C, SCORING_VERSION } from "@/lib/scoring/config";

export const metadata = pageMeta({
  title: "Méthode et Living Score : comment BATY analyse un bien",
  description: "Sources officielles, calcul du Living Score, limites des données : comment BATY évalue le bruit, la lumière, la nature, le temps et le confort d'un bien.",
  path: "/fr/methode",
});

const rows = [
  { d: "01 — Silence", input: "Niveau d'évaluation Lr du bruit routier (jour, nuit) et ferroviaire (jour) au droit du bâtiment", unit: "dB(A)", source: "OFEV — sonBASE (via geo.admin.ch)", date: "Selon millésime publié par l'OFEV", calc: `Jour : ${C.silence.day.worst} dB(A) → 0, ${C.silence.day.best} dB(A) → 100 (somme énergétique route + rail). Nuit : ${C.silence.night.worst} → 0, ${C.silence.night.best} → 100. Pondération nuit ${C.silence.nightWeight * 100} %.`, conf: "Moyenne", limits: "Modèle national à 10 m, exposition extérieure. Ne mesure ni l'isolation des fenêtres ni le bruit intérieur, ni le voisinage.", verif: "Estimé — mesure intérieure possible lors d'une visite" },
  { d: "02 — Lumière", input: "Rayonnement solaire annuel moyen sur la façade la mieux exposée ; orientation", unit: "kWh/m²·an", source: "OFEN — Potentiel solaire des façades", date: "Date de création du jeu de données indiquée par l'OFEN", calc: `${C.light.facade.worst} kWh/m²·an → 0, ${C.light.facade.best} → 100.`, conf: "Moyenne", limits: "Échelle du bâtiment, pas du logement : l'étage, le vis-à-vis et la végétation ne sont pas pris en compte.", verif: "Estimé — vérification sur place des pièces de vie" },
  { d: "03 — Nature", input: "Distance au lac ou cours d'eau le plus proche ; parcs et forêts si la source OSM est activée", unit: "minutes à pied (80 m/min)", source: "swisstopo — swissTLM3D ; © OpenStreetMap (ODbL)", date: "Mise à jour courante des jeux de données", calc: `Meilleur temps de marche : ${C.nature.walkMinutes.worst} min → 0, ${C.nature.walkMinutes.best} min → 100.`, conf: "Moyenne à faible", limits: "Distance à vol d'oiseau en ligne ; le cheminement réel est calculé lors de l'analyse complète.", verif: "Estimé" },
  { d: "04 — Temps", input: "Classe de desserte en transports publics (A–D) ; arrêt le plus proche", unit: "classe ; minutes à pied", source: "ARE — Niveaux de qualité de desserte ; OFT — arrêts", date: "Horaire de référence de l'ARE", calc: `Classe A = 100, B = 80, C = 60, D = 40, hors classe = ${C.time.noClass}. Arrêt : ${C.time.stopMinutes.worst} min → 0, ${C.time.stopMinutes.best} min → 100. Moyenne des deux.`, conf: "Élevée (classe), moyenne (arrêt)", limits: "Ne connaît pas vos destinations : le trajet porte-à-porte est calculé pour vous dans l'analyse personnalisée.", verif: "Estimé" },
  { d: "05 — Confort", input: "Période de construction ; énergie de chauffage principale", unit: "code RegBL", source: "OFS — Registre fédéral des bâtiments et des logements", date: "Date d'export indiquée par le registre", calc: "Score de base selon l'époque de construction, ajusté selon la source d'énergie (renouvelable +, fossile −).", conf: "Faible", limits: "Indicateur indirect : ignore les rénovations, l'état réel, l'acoustique et la performance mesurée.", verif: "Estimé — à confirmer par CECB ou expertise" },
];

const faq = [
  ["Qu'est-ce que le BATY Living Score ?", "Une évaluation sur 100 des caractéristiques observables d'un lieu — environnement et bâtiment — selon cinq dimensions : silence, lumière, nature, temps et confort. Il est identique pour tout le monde."],
  ["Et le BATY Lifestyle Match ?", "Un score personnel : il pondère les mêmes dimensions selon vos priorités. Deux personnes peuvent obtenir un Lifestyle Match très différent pour un même lieu. Les deux scores ne sont jamais présentés comme équivalents."],
  ["Que se passe-t-il quand une donnée manque ?", `La dimension affiche « Données insuffisantes » et ne reçoit aucun score. Le Living Score global n'est calculé qu'à partir de ${C.minDimensions} dimensions renseignées ; le Lifestyle Match exige que 60 % de vos priorités soient couvertes.`],
  ["Un bon score garantit-il un logement calme ou une bonne affaire ?", "Non. BATY ne garantit ni le confort acoustique, ni la valeur d'un bien, ni des effets sur la santé, ni un rendement. L'analyse en ligne est indicative et ne remplace ni une visite, ni une expertise technique, ni une estimation professionnelle."],
  ["Quelle différence entre estimé et vérifié ?", "Une valeur estimée provient d'un modèle ou d'un registre public. Une valeur vérifiée a été mesurée ou constatée sur place par BATY ou un spécialiste mandaté, avec date et protocole."],
];

export default function Page() {
  return (
    <>
      <PageHero chapter="08 Méthode" title={<>Mesurer ce qui <span className="accent">change votre quotidien.</span></>} lead="Comment BATY transforme des données publiques, des visites et vos priorités en décisions immobilières éclairées." crumbs={[{ name: "Méthode", path: "/fr/methode" }]} />

      <section className="section env-limestone">
        <div className="wrap page-grid">
          <aside className="page-aside stack">
            <p className="mono muted">Deux scores, deux questions</p>
            <div style={{ color: "var(--forest)", maxWidth: "16rem" }}><Signature values={{ silence: 72, light: 81, nature: 64, time: 88, comfort: null }} title="Profil avec une dimension non renseignée" /></div>
            <p className="small muted">La cinquième ligne en pointillé signale « Données insuffisantes ».</p>
          </aside>
          <div className="cards-2">
            <div className="card"><p className="mono muted">BATY Living Score</p><p className="h3">Que vaut ce lieu, objectivement ?</p><p className="muted">Une évaluation des caractéristiques observables du bien et de son environnement, identique pour tous, avec sa provenance et son niveau de confiance.</p></div>
            <div className="card"><p className="mono muted">BATY Lifestyle Match</p><p className="h3">Ce lieu vous convient-il, à vous ?</p><p className="muted">Un alignement personnel entre ce lieu et vos priorités. Il dépend de vous — il ne décrit jamais la qualité intrinsèque d&apos;un bien.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="chapter"><b>A</b><span className="ch-dot">·</span>Les cinq dimensions en détail — méthode {SCORING_VERSION}</p>
          <div style={{ overflowX: "auto", marginTop: "2rem" }}>
            <table className="table" style={{ minWidth: "64rem" }}>
              <thead><tr><th>Dimension</th><th>Données d&apos;entrée</th><th>Unité</th><th>Source et date</th><th>Calcul (0–100)</th><th>Confiance</th><th>Limites</th><th>Statut</th></tr></thead>
              <tbody>{rows.map((r) => <tr key={r.d}><td><b>{r.d}</b></td><td>{r.input}</td><td className="mono">{r.unit}</td><td>{r.source}<br /><span className="muted small">{r.date}</span></td><td>{r.calc}</td><td>{r.conf}</td><td className="muted">{r.limits}</td><td>{r.verif}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="cards-2 cards-3" style={{ marginTop: "3rem" }}>
            <div className="card"><p className="mono muted">Normalisation</p><p className="small">Chaque indicateur est ramené sur 0–100 par une fonction linéaire bornée, aux seuils publiés ci-dessus. Les seuils sont versionnés.</p></div>
            <div className="card"><p className="mono muted">Pondération</p><p className="small">Living Score : pondération égale par défaut, configurable. Lifestyle Match : pondération issue de vos réponses, normalisée à 100 %.</p></div>
            <div className="card"><p className="mono muted">Extérieur et intérieur</p><p className="small">Les estimations environnementales extérieures et les mesures intérieures sont toujours présentées séparément, jamais fusionnées.</p></div>
          </div>
        </div>
      </section>

      <section className="section env-limestone">
        <div className="wrap">
          <p className="chapter"><b>B</b><span className="ch-dot">·</span>L&apos;accompagnement</p>
          <ol className="method-steps" style={{ marginTop: "3rem" }}>
            {methodSteps.map((s) => <li key={s.n}><span className="method-node" aria-hidden="true" /><p className="mono muted">{s.n}</p><h2 className="h3">{s.t}</h2><p className="small muted">{s.d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap page-grid">
          <div className="page-aside stack"><p className="chapter"><b>C</b><span className="ch-dot">·</span>Questions fréquentes</p><Link className="btn" href={href("match")}>Démarrer ma recherche <span className="arrow">→</span></Link></div>
          <div className="qa">{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
    </>
  );
}

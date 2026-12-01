import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Img } from "@/components/Img";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";
import { team, TEAM_IS_PLACEHOLDER } from "@/content/team";

if (TEAM_IS_PLACEHOLDER && process.env.NODE_ENV === "production") console.warn("[BATY] Équipe fictive sur /a-propos — remplacer src/content/team.ts avant la mise en ligne.");

export const metadata = pageMeta({ title: "À propos de BATY : intelligence résidentielle à Genève", description: "BATY est une société genevoise de conseil immobilier côté acheteur et d'intelligence résidentielle. Nos principes : indépendance, transparence, précision.", path: "/fr/a-propos" });

const principles = [
  ["Indépendance", "Nous conseillons l'acheteur. Nos recommandations ne dépendent pas d'un vendeur."],
  ["Transparence", "Chaque chiffre porte sa source, sa date et sa limite. Une donnée manquante est signalée, jamais remplacée."],
  ["Précision", "Nous distinguons toujours ce qui est estimé de ce qui est vérifié, l'extérieur de l'intérieur."],
  ["Discrétion", "Vos projets et vos informations restent confidentiels. Nous collectons le strict nécessaire."],
];

export default function Page() {
  return (
    <>
      <PageHero chapter="05 À propos" title={<>Une société suisse, <span className="accent">attentive à la vie</span> qui se déroule dans les lieux.</>} lead="BATY réunit le conseil immobilier, l'analyse de données territoriales et une sensibilité architecturale, depuis Genève." crumbs={[{ name: "À propos", path: "/fr/a-propos" }]} />
      <section className="section env-limestone">
        <div className="wrap page-grid">
          <Img k="team1" className="page-aside" ratio="2 / 3" sizes="(min-width: 1100px) 30vw, 92vw" caption="Ne représente pas l'équipe BATY" />
          <div className="stack" style={{ ["--stack" as string]: "2.5rem" }}>
            <div className="lead prose stack"><p>Nous sommes partis d&apos;un constat simple : les annonces décrivent des surfaces, des pièces et des prix, rarement la vie qu&apos;un lieu rend possible. Pourtant, le silence d&apos;une chambre, la lumière d&apos;un séjour ou vingt minutes de trajet en moins pèsent chaque jour.</p><p>BATY rend ces dimensions visibles, compréhensibles et comparables — pour que chacun puisse choisir en connaissance de cause.</p></div>
            <div className="cards-2">{principles.map(([t, d], i) => <div key={t} className="card"><p className="mono muted">0{i + 1}</p><h2 className="h3">{t}</h2><p className="muted">{d}</p></div>)}</div>
            <div className="card"><p className="mono muted">Perspective — BATY Homes</p><p className="muted">À terme, nous souhaitons concevoir des logements avec des partenaires architectes et constructeurs autour d&apos;objectifs de qualité de vie mesurables. Il s&apos;agit d&apos;une orientation de développement, pas d&apos;une offre actuelle.</p></div>
            <div className="row"><Link href={href("contact")} className="btn">Prendre rendez-vous <span className="arrow">→</span></Link></div>
          </div>
        </div>
      </section>
      <section className="section env-paper" aria-labelledby="team-title">
        <div className="wrap">
          <p className="chapter" data-reveal=""><b>A</b><span className="ch-dot">·</span>L&apos;équipe</p>
          <h2 id="team-title" className="h2 team-title" data-reveal="">Six regards sur <span className="accent">un même lieu.</span></h2>
          <p className="lead muted team-lead" data-reveal="">Conseil, marché, données, architecture, accompagnement et produit : chaque bien est lu par plusieurs compétences avant de vous être recommandé.</p>
          <ul className="team">
            {team.map((m, i) => (
              <li key={m.name} className="member" data-reveal="" style={{ ["--d" as string]: `${(i % 3) * 0.07}s` }}>
                <div className="member-mark" aria-hidden="true"><span>{m.initials}</span></div>
                <p className="mono muted">{String(i + 1).padStart(2, "0")} · {m.focus}</p>
                <h3 className="member-name">{m.name}</h3>
                <p className="member-role">{m.role}</p>
                <p className="muted small">{m.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

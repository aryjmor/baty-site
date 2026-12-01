import Image from "next/image";
import Link from "next/link";
import { href } from "@/i18n/config";
import { large } from "@/content/images";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Img } from "@/components/Img";
import { Signature } from "@/components/Signature";
import { LeadForm } from "@/components/LeadForm";

export const metadata = pageMeta({
  title: "Chasseur immobilier à Genève, côté acheteur — BATY Advisory",
  description: "BATY Advisory vous accompagne dans la recherche et l'achat de votre bien à Genève : sélection, analyse indépendante, avis sur le prix, négociation.",
  path: "/fr/advisory",
});

const WHO = [
  { t: "Vous vous installez à Genève", d: "Vous ne connaissez pas encore les communes, les écoles, les trajets. Nous vous aidons à choisir un environnement avant de choisir un bien." },
  { t: "Votre vie change", d: "Un enfant, un nouveau travail, plus de calme, moins de trajets. Vous savez ce que vous voulez vivre, moins où le trouver." },
  { t: "Vous manquez de temps", d: "Veille, visites, dossiers, négociation : nous faisons le travail de recherche et vous ne voyez que les lieux qui valent votre attention." },
  { t: "Vous voulez un second regard", d: "Vous avez trouvé un bien. Avant de signer, une analyse indépendante de l'environnement, du bâtiment et du prix." },
];

const COMPARE = [
  { a: "Vous partez des annonces disponibles", b: "Nous partons de votre manière de vivre" },
  { a: "Recherche limitée à quelques quartiers connus", b: "Des communes auxquelles vous n'auriez pas pensé" },
  { a: "Surface, pièces, prix", b: "Silence, lumière, nature, temps, confort — puis surface et prix" },
  { a: "L'agent travaille pour le vendeur", b: "Nous travaillons uniquement pour vous, l'acquéreur" },
  { a: "Vous découvrez les contraintes après l'achat", b: "Bruit, bâtiment, servitudes, charges : vérifiés avant l'offre" },
];

const STAGES = [
  { n: "01", t: "Comprendre", benefit: "Nous comprenons la vie que vous souhaitez mener.", what: "Un entretien approfondi, le Lifestyle Match, vos trajets et vos contraintes.", get: "Votre Profil BATY et un cahier des charges clair." },
  { n: "02", t: "Identifier", benefit: "Nous identifions les lieux qui vous correspondent.", what: "Sélection des communes et des secteurs, veille du marché, réseau de professionnels.", get: "Une carte de vos secteurs prioritaires et une présélection argumentée." },
  { n: "03", t: "Analyser", benefit: "Nous étudions ce que les annonces ne vous disent pas.", what: "Données publiques, visite attentive, documents, mesures sur place si nécessaire.", get: "Une analyse BATY par bien retenu, avec ses limites clairement indiquées." },
  { n: "04", t: "Conseiller", benefit: "Nous vous aidons à prendre une décision éclairée.", what: "Avis argumenté sur le prix demandé, stratégie d'offre, accompagnement dans la négociation.", get: "Une recommandation écrite : acheter, négocier ou renoncer." },
  { n: "05", t: "Acquérir", benefit: "Nous vous accompagnons jusqu'à votre futur chez-vous.", what: "Coordination avec le notaire, la banque, les architectes et les experts indépendants.", get: "Un interlocuteur unique jusqu'à la signature de l'acte." },
];

const ANALYSIS = [
  { t: "L'environnement", d: "Exposition au bruit, ensoleillement, accès à la nature, desserte et trajets vers vos destinations." },
  { t: "Le bâtiment", d: "Époque, énergie, enveloppe, travaux à prévoir. Avec un expert indépendant lorsque c'est nécessaire." },
  { t: "Le cadre juridique", d: "Extraits du registre foncier, servitudes, règlement de PPE, droits à bâtir : ce qu'il faut lire avant l'offre." },
  { t: "Le prix", d: "Une lecture argumentée du prix demandé au regard du bien, de son état et de son environnement." },
];

const FAQ = [
  { q: "BATY est-il une agence immobilière ?", a: "Non. BATY ne vend pas de biens pour le compte de propriétaires. Nous conseillons l'acquéreur, de la définition du projet à la signature." },
  { q: "Combien coûte l'accompagnement ?", a: "Les modalités de mandat et d'honoraires vous sont présentées par écrit lors du premier entretien, avant tout engagement. Le premier échange est sans engagement." },
  { q: "Travaillez-vous en dehors de Genève ?", a: "Nous intervenons à Genève et en Suisse romande, notamment sur la côte vaudoise. Les données publiques utilisées couvrent toute la Suisse." },
  { q: "Les scores BATY sont-ils des mesures ?", a: "Le Living Score est une lecture préliminaire fondée sur des données publiques. Ce qui doit être mesuré sur place — le bruit dans une chambre, par exemple — l'est lors de l'analyse complète, et toujours présenté comme tel." },
];

export default function Page() {
  const hero = large("interiorWide");
  return (
    <>
      <section className="cx-hero dark" data-hero="" data-chapter="Advisory" data-tone="dark" aria-labelledby="cx-title">
        <div className="cx-hero-bg" aria-hidden="true"><Image src={hero.src} alt="" fill priority sizes="100vw" quality={85} /></div>
        <div className="wrap cx-hero-inner">
          <nav aria-label="Fil d'Ariane" className="mono cx-crumbs"><Link href={href("home")}>BATY</Link> / <span>Advisory</span></nav>
          <p className="chapter"><b>BATY</b><span className="ch-dot">·</span>Advisory · conseil côté acquéreur</p>
          <h1 id="cx-title" className="cx-title">Trouver le bon lieu. <span className="accent">Puis l&apos;acheter dans de bonnes conditions.</span></h1>
          <div className="cx-hero-foot">
            <p className="lead">BATY Advisory vous accompagne dans la recherche et l&apos;achat de votre résidence à Genève et en Suisse romande, en partant de la vie que vous souhaitez mener.</p>
            <div className="row">
              <Link href="#premier-entretien" className="btn">Prendre rendez-vous <span className="arrow">→</span></Link>
              <Link href={href("match")} className="btn btn-ghost">Commencer par le Lifestyle Match</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section env-paper" aria-labelledby="cx-who">
        <div className="wrap">
          <p className="chapter" data-reveal=""><b>01</b><span className="ch-of">/ 06</span><span className="ch-dot">·</span>Pour qui</p>
          <h2 id="cx-who" className="h2 cx-h" data-reveal="">Pour celles et ceux qui achètent <span className="accent">un lieu de vie,</span> pas seulement des mètres carrés.</h2>
          <div className="cx-who">
            {WHO.map((w, i) => (
              <div key={w.t} className="cx-who-i" data-reveal="" style={{ ["--d" as string]: `${i * 0.07}s` }}>
                <p className="mono muted">0{i + 1}</p>
                <h3 className="h3">{w.t}</h3>
                <p className="muted">{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section env-limestone" aria-labelledby="cx-why">
        <div className="wrap">
          <p className="chapter" data-reveal=""><b>02</b><span className="ch-of">/ 06</span><span className="ch-dot">·</span>Ce qui change</p>
          <h2 id="cx-why" className="h2 cx-h" data-reveal="">Une recherche qui commence <span className="accent">par votre quotidien.</span></h2>
          <div className="cx-cmp" role="table" aria-label="Recherche traditionnelle et accompagnement BATY">
            <div className="cx-cmp-h mono" role="row"><span role="columnheader">Recherche traditionnelle</span><span role="columnheader">Avec BATY Advisory</span></div>
            {COMPARE.map((c, i) => (
              <div key={c.a} className="cx-cmp-r" role="row" data-reveal="" style={{ ["--d" as string]: `${i * 0.05}s` }}>
                <span role="cell" className="muted">{c.a}</span>
                <span role="cell">{c.b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section env-paper" aria-labelledby="cx-how">
        <div className="wrap">
          <p className="chapter" data-reveal=""><b>03</b><span className="ch-of">/ 06</span><span className="ch-dot">·</span>Comment</p>
          <h2 id="cx-how" className="h2 cx-h" data-reveal="">Cinq étapes, <span className="accent">et ce que chacune vous apporte.</span></h2>
          <ol className="cx-stages">
            {STAGES.map((s) => (
              <li key={s.n} className="cx-stage" data-reveal="">
                <div className="cx-stage-h"><span className="mono muted">{s.n}</span><h3 className="cx-stage-t">{s.t}</h3></div>
                <p className="cx-stage-b">{s.benefit}</p>
                <dl className="cx-stage-d">
                  <div><dt className="mono muted">Ce que nous faisons</dt><dd>{s.what}</dd></div>
                  <div><dt className="mono muted">Ce que vous recevez</dt><dd>{s.get}</dd></div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section dark cx-analysis" data-tone="dark" aria-labelledby="cx-an">
        <div className="wrap cx-an-grid">
          <div className="stack" style={{ ["--stack" as string]: "1.5rem" }}>
            <p className="chapter" data-reveal=""><b>04</b><span className="ch-of">/ 06</span><span className="ch-dot">·</span>L&apos;analyse indépendante</p>
            <h2 id="cx-an" className="h2" data-reveal="">Ce qu&apos;une analyse BATY <span className="accent">vous apprend avant l&apos;offre.</span></h2>
            <p className="lead muted" data-reveal="">Chaque bien retenu fait l&apos;objet d&apos;une lecture complète. Les données estimées et les constats vérifiés sont toujours distingués.</p>
            <div className="cx-sig" aria-hidden="true">
              <Signature values={{ silence: 72, light: 86, nature: 80, time: 64, comfort: null }} labels="names" />
              <p className="mono muted">Profil BATY · confort : données insuffisantes</p>
            </div>
          </div>
          <ul className="cx-an-list">
            {ANALYSIS.map((a, i) => (
              <li key={a.t} data-reveal="" style={{ ["--d" as string]: `${i * 0.06}s` }}>
                <span className="mono">0{i + 1}</span>
                <div><h3 className="h3">{a.t}</h3><p className="muted">{a.d}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section env-limestone" aria-labelledby="cx-commit">
        <div className="wrap cx-commit">
          <Img k="stone1" ratio="4 / 5" sizes="(min-width: 1000px) 34vw, 92vw" caption="Pierre et bois" />
          <div className="stack" style={{ ["--stack" as string]: "2rem" }}>
            <p className="chapter" data-reveal=""><b>05</b><span className="ch-of">/ 06</span><span className="ch-dot">·</span>Nos engagements</p>
            <h2 id="cx-commit" className="h2" data-reveal="">De votre côté <span className="accent">de la table.</span></h2>
            <ul className="cx-commits">
              <li><b>Indépendance.</b> Nous conseillons l&apos;acquéreur, jamais le vendeur du même bien.</li>
              <li><b>Transparence.</b> Chaque information indique sa source, sa date et son niveau de fiabilité.</li>
              <li><b>Honnêteté.</b> Si un bien ne vous correspond pas, nous vous le disons, même s&apos;il faut renoncer.</li>
              <li><b>Clarté.</b> Mandat et honoraires présentés par écrit lors du premier entretien, avant tout engagement.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="premier-entretien" className="section env-paper" aria-labelledby="cx-start">
        <div className="wrap cx-start">
          <div className="stack" style={{ ["--stack" as string]: "1.5rem" }}>
            <p className="chapter"><b>06</b><span className="ch-of">/ 06</span><span className="ch-dot">·</span>Premier entretien</p>
            <h2 id="cx-start" className="h2">Parlons de <span className="accent">votre projet.</span></h2>
            <p className="lead muted">Un premier échange sans engagement, pour comprendre ce que vous cherchez et vous dire honnêtement si nous pouvons vous aider.</p>
            <div className="cx-faq">
              {FAQ.map((f) => (
                <details key={f.q}><summary>{f.q}</summary><p className="muted">{f.a}</p></details>
              ))}
            </div>
          </div>
          <div className="cx-form">
            <LeadForm full defaultSubject="Accompagnement BATY Advisory" source="consultation" event="consultation_requested" submitLabel="Demander un premier entretien" messageLabel="Votre projet en quelques lignes (facultatif)" intro="Un conseiller BATY vous répond personnellement." />
          </div>
        </div>
      </section>

      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "BATY Advisory — conseil immobilier côté acquéreur", description: "Accompagnement à la recherche et à l'acquisition d'un bien résidentiel à Genève et en Suisse romande.", provider: { "@id": site.url + "/#organization" }, areaServed: ["Genève", "Suisse romande"], url: site.url + "/fr/advisory" }} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Advisory", path: "/fr/advisory" }])} />
    </>
  );
}

import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Politique de confidentialité", description: "Comment BATY collecte, utilise et protège vos données personnelles, conformément à la loi fédérale sur la protection des données (nLPD).", path: "/fr/confidentialite" });

export default function Page() {
  return (
    <>
      <PageHero chapter="— Confidentialité" title="Politique de confidentialité" crumbs={[{ name: "Confidentialité", path: "/fr/confidentialite" }]}>
        <p className="notice">Projet de texte à faire valider par un juriste avant la mise en ligne. Les éléments entre crochets sont à compléter.</p>
      </PageHero>
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <div className="longform">
          <h2>Responsable du traitement</h2>
          <p>{site.legal.company}, {site.legal.address}. Contact : <a className="link" href={`mailto:${site.legal.email}`}>{site.legal.email}</a>.</p>
          <h2>Données collectées</h2>
          <ul>
            <li>Formulaires (Lifestyle Match, demande d&apos;analyse, demande sur un bien, contact) : prénom, adresse e-mail, téléphone facultatif, message facultatif et réponses au questionnaire.</li>
            <li>Analyse d&apos;adresse : l&apos;adresse saisie est transmise aux services publics de géodonnées (swisstopo/geo.admin.ch, transport.opendata.ch le cas échéant) pour produire l&apos;analyse ; elle n&apos;est pas enregistrée par BATY, sauf si vous envoyez ensuite une demande.</li>
            <li>Mesure d&apos;audience : statistiques agrégées sans cookie (Plausible Analytics, hébergement UE), sans adresse, coordonnées ni profil.</li>
            <li>Réponses en cours du Lifestyle Match : conservées uniquement dans votre navigateur (stockage local) jusqu&apos;à leur envoi ou leur effacement.</li>
          </ul>
          <h2>Finalités</h2>
          <p>Répondre à votre demande, vous adresser votre profil ou votre analyse, et, si vous le souhaitez, vous accompagner dans votre projet immobilier. Aucune donnée n&apos;est vendue. Aucune newsletter n&apos;est envoyée sans votre accord explicite.</p>
          <h2>Sous-traitants</h2>
          <p>[Hébergement — à compléter], [Base de données Supabase — région à préciser], [Resend — envoi d&apos;e-mails transactionnels], Plausible Analytics. Les transferts hors de Suisse sont encadrés conformément à la nLPD.</p>
          <h2>Durée de conservation</h2>
          <p>Les demandes sans suite sont supprimées après [24 mois — durée à valider]. Les données liées à un mandat sont conservées selon les obligations légales applicables.</p>
          <h2>Vos droits</h2>
          <p>Vous pouvez demander l&apos;accès, la rectification, l&apos;effacement ou la remise de vos données, et vous opposer à un traitement, en écrivant à {site.legal.email}. Vous pouvez également vous adresser au Préposé fédéral à la protection des données et à la transparence (PFPDT).</p>
          <h2>Caractère indicatif des analyses</h2>
          <p>Les analyses préliminaires sont indicatives. Elles ne remplacent ni une visite, ni une estimation professionnelle, ni une expertise technique, et ne constituent aucune garantie.</p>
        </div>
      </div>
    </>
  );
}

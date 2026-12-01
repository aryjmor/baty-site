import { ServicePage } from "@/components/ServicePage";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "BATY Intelligence : analyser un bien immobilier en Suisse", description: "Une lecture claire de n'importe quelle adresse suisse à partir des données publiques fédérales, pour comparer des biens avant de les visiter.", path: "/fr/intelligence" });

export default function Page() {
  return (
    <ServicePage
      chapter="03 BATY Intelligence" title={<>Comprendre un lieu <span className="accent">avant de l&apos;acheter.</span></>}
      lead="Une intelligence résidentielle fondée sur des sources suisses officielles, expliquée simplement." path="/fr/intelligence" crumb="Intelligence"
      serviceName="BATY Intelligence — analyse de lieux de vie" serviceDesc="Analyse préliminaire gratuite d'une adresse suisse et analyse complète d'un bien sur demande." image="lakeWide"
      intro={["Chaque adresse a une histoire que l'annonce ne raconte pas : le bruit de la route la nuit, le soleil d'hiver sur la façade, les minutes jusqu'à la forêt, l'âge du chauffage.", "L'analyse préliminaire en ligne est gratuite et immédiate. L'analyse complète, réalisée par un conseiller, ajoute visites, mesures, trajets personnalisés et lecture des documents du bien."]}
      blocks={[
        { title: "Analyse préliminaire — gratuite", text: "Cinq dimensions, sources citées, niveau de confiance et limites. Sans inscription." },
        { title: "Analyse complète — sur demande", text: "Visite, mesures intérieures, trajets vers vos destinations, documents, points de vigilance. Les conditions sont communiquées avant toute commande." },
        { title: "Sources suisses officielles", text: "OFEV, OFEN, OFS, ARE, OFT, swisstopo — et des jeux de données cantonaux à mesure de leur intégration." },
        { title: "Transparence", text: "Chaque valeur est datée et sourcée. Quand une donnée manque, nous l'écrivons plutôt que de l'inventer." },
      ]}
      cta={{ label: "Analyser une adresse", href: href("analysis") }} secondary={{ label: "Lire la méthode", href: href("method") }}
    />
  );
}

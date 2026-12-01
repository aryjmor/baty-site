import Link from "next/link";
import { AddressAnalyzer } from "@/components/AddressAnalyzer";
import { PageHero } from "@/components/PageHero";
import { href } from "@/i18n/config";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Analyse d'adresse en Suisse : bruit, soleil, transports",
  description: "Saisissez une adresse en Suisse : BATY lit gratuitement les données officielles sur le bruit, l'ensoleillement, la nature, la desserte et le bâtiment.",
  path: "/fr/analyse-adresse",
});

export default function Page() {
  return (
    <>
      <PageHero chapter="03 BATY Intelligence" title={<>Que révèle <span className="accent">votre adresse ?</span></>} lead="Une lecture préliminaire, gratuite et immédiate, fondée sur des sources officielles. Pour un bien que vous envisagez d'acheter — ou pour mieux comprendre votre logement actuel." crumbs={[{ name: "Analyser une adresse", path: "/fr/analyse-adresse" }]} />
      <section className="dark section">
        <div className="wrap page-grid">
          <aside className="page-aside stack">
            <p className="mono muted">Ce que vous obtenez</p>
            <ul className="stack small" style={{ ["--stack" as string]: "0.6rem" }}>
              <li>— Exposition au bruit routier et ferroviaire, jour et nuit</li>
              <li>— Potentiel d&apos;ensoleillement de la façade la mieux exposée</li>
              <li>— Proximité de l&apos;eau et, si configuré, des parcs et forêts</li>
              <li>— Classe de desserte et arrêt le plus proche</li>
              <li>— Époque de construction et énergie de chauffage du bâtiment</li>
            </ul>
            <p className="notice">Chaque valeur indique sa source, sa date, son niveau de confiance et s&apos;il s&apos;agit d&apos;une estimation. Lorsqu&apos;une donnée manque, nous l&apos;écrivons : « Données insuffisantes ».</p>
            <Link className="link" href={href("method")}>Comprendre la méthode →</Link>
          </aside>
          <AddressAnalyzer />
        </div>
      </section>
    </>
  );
}

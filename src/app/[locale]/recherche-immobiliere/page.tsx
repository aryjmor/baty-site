import { LifestyleMatch } from "@/components/LifestyleMatch";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Recherche immobilière à Genève : où vivre selon vous",
  description: "Sept questions pour définir votre profil de vie et découvrir les communes autour de Genève qui vous correspondent. Résultat immédiat, sans compte.",
  path: "/fr/recherche-immobiliere",
});

export default function Page() {
  return (
    <>
      <PageHero chapter="01 Lifestyle Match" title={<>Trouver mon <span className="accent">lieu de vie.</span></>} lead="Quelques questions pour comprendre la vie que vous souhaitez mener. Vous obtenez immédiatement votre profil BATY — sans créer de compte." crumbs={[{ name: "Recherche immobilière", path: "/fr/recherche-immobiliere" }]} />
      <section className="wrap match" style={{ paddingBottom: "var(--section)" }}>
        <LifestyleMatch />
      </section>
    </>
  );
}

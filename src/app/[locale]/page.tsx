import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Dimensions } from "@/components/home/Dimensions";
import { TryBaty } from "@/components/home/TryBaty";
import { TimeCalculator } from "@/components/home/TimeCalculator";
import { Geography } from "@/components/home/Geography";
import { CollectionPreview } from "@/components/home/CollectionPreview";
import { DayTimeline } from "@/components/home/DayTimeline";
import { Method } from "@/components/home/Method";
import { Conversion } from "@/components/home/Conversion";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Recherche immobilière intelligente à Genève — BATY",
  description: "BATY croise données publiques suisses et conseil indépendant pour trouver, analyser et sélectionner à Genève les biens adaptés à votre vie.",
  path: "/fr",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Dimensions />
      <TryBaty />
      <TimeCalculator />
      <Geography />
      <CollectionPreview />
      <DayTimeline />
      <Method />
      <Conversion />
    </>
  );
}

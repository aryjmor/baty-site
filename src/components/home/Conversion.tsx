import Image from "next/image";
import Link from "next/link";
import { large } from "@/content/images";
import { href } from "@/i18n/config";

export function Conversion() {
  const i = large("duskWide");
  return (
    <section className="conv dark" data-chapter="09 / 10 · La bonne adresse" data-tone="dark" aria-labelledby="conv-title">
      <div className="conv-bg" aria-hidden="true">
        <Image src={i.src} alt="" fill sizes="100vw" quality={85} />
      </div>
      <div className="wrap conv-inner">
        <p className="chapter" data-reveal=""><b>09</b><span className="ch-of">/ 10</span><span className="ch-dot">·</span>La bonne adresse</p>
        <h2 id="conv-title" className="conv-title conv-pos" data-reveal="">Les portails immobiliers vous donnent les annonces. <span className="accent">Nous faisons la recherche pour vous.</span></h2>
        <p className="lead" data-reveal="">Un premier entretien sans engagement : vous nous parlez de la vie que vous aimeriez mener, nous vous disons comment nous pouvons vous aider.</p>
        <div className="row" data-reveal="">
          <Link href={href("contact")} className="btn">Prendre un premier entretien <span className="arrow">→</span></Link>
          <Link href={href("match")} className="btn btn-ghost">Démarrer ma recherche</Link>
        </div>
        <p className="mono conv-sig" lang="en" data-reveal="">We measure what makes a place worth living in.</p>
      </div>
    </section>
  );
}

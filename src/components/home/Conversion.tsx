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
        <h2 id="conv-title" className="conv-title" data-reveal="">La bonne adresse <span className="accent">change tout.</span></h2>
        <p className="lead" data-reveal="">Parlez-nous de la vie que vous aimeriez mener. Nous vous aiderons à identifier les lieux qui lui correspondent.</p>
        <div className="row" data-reveal="">
          <Link href={href("match")} className="btn">Trouver mon lieu de vie <span className="arrow">→</span></Link>
          <Link href={href("contact")} className="btn btn-ghost">Prendre rendez-vous</Link>
        </div>
      </div>
    </section>
  );
}

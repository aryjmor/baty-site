import Link from "next/link";
export default function NotFound() {
  return (
    <section className="wrap page-top page-hero" style={{ minHeight: "70svh" }}>
      <p className="mono muted">404 — ADRESSE INTROUVABLE</p>
      <h1 className="page-title">Cette page <span className="accent">n&apos;existe pas.</span></h1>
      <div className="row"><Link href="/fr" className="btn">Retour à l&apos;accueil <span className="arrow">→</span></Link><Link href="/fr/analyse-adresse" className="btn btn-ghost">Analyser une adresse</Link></div>
    </section>
  );
}

"use client";
import { Wordmark } from "./Wordmark";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { href } from "@/i18n/config";
import { mainNav } from "@/content/navigation";
import { Signature } from "./Signature";

/** BATY logomark — the five-line Profil signature, reduced to a glyph. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 26 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M1 19h24" />
      <path d="M4 19V7M9 19V3M14 19V10M19 19V5M23 19V11" />
    </svg>
  );
}

/**
 * Header as an architect's title block (cartouche): hairline-separated cells —
 * mark, current chapter, navigation with a sliding indicator, live Geneva readout,
 * language, CTA — and a reading-progress rule with ten chapter ticks.
 */
export function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [chapter, setChapter] = useState("");
  const [onHero, setOnHero] = useState(false);
  const [ind, setInd] = useState<{ x: number; w: number; on: boolean }>({ x: 0, w: 0, on: false });
  const last = useRef(0);
  const bar = useRef<HTMLSpanElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) { setPrevPath(pathname); setOpen(false); }

  // Scroll: solid state, hide on scroll down, reading progress, chapter + tone under the header.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setSolid(y > 24);
      // Hide while scrolling down, reveal as soon as the visitor scrolls up.
      const delta = y - last.current;
      if (y < 120) setHidden(false);
      else if (delta > 2) setHidden(true);
      else if (delta < -2) setHidden(false);
      if (Math.abs(delta) > 2) last.current = y;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      const probe = 72;
      let current: HTMLElement | null = null;
      document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) current = s;
      });
      const c = current as HTMLElement | null;
      setChapter(c?.dataset.chapter ?? "");
      setTone(c?.dataset.tone === "dark" ? "dark" : "light");
      // On a hero, the header is reduced to brand + navigation: no chapter counter, no duplicate CTA.
      const h = document.querySelector<HTMLElement>("main [data-hero]");
      setOnHero(!!h && h.getBoundingClientRect().bottom > probe + 8);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Sliding indicator under the hovered (or current) nav item.
  const moveTo = (el: HTMLElement | null) => {
    const nav = navRef.current;
    if (!nav || !el) return setInd((s) => ({ ...s, on: false }));
    const a = el.getBoundingClientRect(), b = nav.getBoundingClientRect();
    setInd({ x: a.left - b.left, w: a.width, on: true });
  };
  const current = () => navRef.current?.querySelector<HTMLElement>('[aria-current="page"]') ?? null;
  const resetInd = () => moveTo(current());
  useEffect(() => {
    const t = setTimeout(() => {
      const nav = navRef.current, el = nav?.querySelector<HTMLElement>('[aria-current="page"]');
      if (!nav || !el) return setInd((s) => ({ ...s, on: false }));
      const a = el.getBoundingClientRect(), b = nav.getBoundingClientRect();
      setInd({ x: a.left - b.left, w: a.width, on: true });
    }, 50);
    return () => clearTimeout(t);
  }, [pathname]);

  const darkMode = open || (!solid && tone === "dark");
  return (
    <>
      <header className="hd" data-solid={solid && !open} data-hidden={hidden && !open} data-dark={darkMode} data-open={open} data-onhero={onHero && !open}>
        <div className="hd-inner">
          <Link href={href("home")} className="hd-cell hd-brand" aria-label="BATY — accueil">
            <Wordmark className="hd-word" />
          </Link>

          <div className="hd-cell hd-chapter" aria-hidden="true">
            <span className="hd-k">Chapitre</span>
            <span className="hd-v" key={chapter}>{chapter || "Real estate, designed around life."}</span>
          </div>

          <nav className="hd-cell hd-nav" aria-label="Navigation principale" ref={navRef} onMouseLeave={resetInd}>
            {mainNav.map((n, i) => (
              <Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href) ? "page" : undefined} onMouseEnter={(e) => moveTo(e.currentTarget)} onFocus={(e) => moveTo(e.currentTarget)}>
                <span className="hd-idx">0{i + 1}</span>
                <span className="hd-label">{n.label}</span>
              </Link>
            ))}
            <span className="hd-ind" aria-hidden="true" style={{ transform: `translateX(${ind.x}px)`, width: ind.w, opacity: ind.on ? 1 : 0 }} />
          </nav>

          <div className="hd-cell hd-lang" aria-label="Langue">
            <span aria-current="true">FR</span>
            <span aria-disabled="true" title="English version in preparation">EN</span>
            <span aria-disabled="true" title="Deutsche Version in Vorbereitung">DE</span>
          </div>

          <Link href={href("match")} className="hd-cta" tabIndex={onHero && !open ? -1 : undefined} aria-hidden={onHero && !open ? true : undefined}>
            <span className="hd-cta-l">Trouver mon lieu de vie <span className="arrow">→</span></span>
          </Link>

          <button className="hd-cell hd-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            <span className="hd-menu-l" key={open ? "c" : "o"}>{open ? "Fermer" : "Menu"}</span>
            <span className="hd-burger" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
        <div className="hd-progress" aria-hidden="true">
          <span ref={bar} />
          {Array.from({ length: 11 }, (_, i) => <b key={i} style={{ left: `${i * 10}%` }} />)}
        </div>
      </header>

      <div id="menu" className="menu" data-open={open} aria-hidden={!open} inert={!open}>
        <Signature className="lines" values={{ silence: 82, light: 64, nature: 90, time: 55, comfort: 70 }} labels={false} title="Profil BATY" />
        <nav aria-label="Menu">
          {mainNav.map((n, i) => (
            <Link key={n.href} href={n.href} style={{ ["--i" as string]: i }}><span className="idx">0{i + 1}</span>{n.label}</Link>
          ))}
        </nav>
        <div className="menu-foot">
          <Link href={href("match")} className="btn" style={{ justifySelf: "start" }}>Trouver mon lieu de vie <span className="arrow">→</span></Link>
          <div className="annot-row mono" style={{ color: "#a7aa9f" }}>
            <span>FR · <span style={{ opacity: 0.5 }}>EN · DE en préparation</span></span>
          </div>
        </div>
      </div>
    </>
  );
}

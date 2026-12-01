"use client";
import { useEffect, useRef, useState } from "react";

const V = process.env.NEXT_PUBLIC_FLAT_PREVIEW === "1" ? "video/" : "/video/";
export const HERO_POSTER = `${V}baty-hero-film-poster.webp`;

/**
 * Hero background film (Lavaux, graded like the site photography). The poster paints
 * first; the file is chosen after mount (720p on small screens or Save-Data, 1080p
 * otherwise) so it never competes with the LCP. No autoplay under reduced motion, and a
 * visible pause control (WCAG 2.2.2) since the loop lasts more than five seconds.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    // Start the film only once the page has loaded and the main thread is idle: the poster
    // is the LCP, and decoding video during load would block interaction (measured: TBT
    // 1.7 s with immediate start vs 0.3 s without video, Lighthouse mobile).
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      v.src = `${V}baty-hero-film-${window.matchMedia("(max-width: 900px)").matches ? "720" : "1080"}.mp4?v=3`;
      v.play().then(() => { if (!cancelled) setReady(true); setPlaying(true); }).catch(() => setReady(false));
    };
    const idle = () => { if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(start, { timeout: 2500 }); else setTimeout(start, 1200); };
    if (document.readyState === "complete") idle(); else window.addEventListener("load", idle, { once: true });
    return () => { cancelled = true; window.removeEventListener("load", idle); };
  }, []);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { void v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };
  return (
    <>
      <video ref={ref} className="hero2-video" poster={HERO_POSTER} muted loop playsInline preload="none" aria-hidden="true" data-on={ready} />
      {ready && (
        <button type="button" className="hero2-pause mono" onClick={toggle} aria-label={playing ? "Mettre la vidéo en pause" : "Lire la vidéo"}>
          {playing ? "Pause" : "Lecture"}
        </button>
      )}
    </>
  );
}

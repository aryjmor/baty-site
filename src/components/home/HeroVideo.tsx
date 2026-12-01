"use client";
import { useEffect, useRef, useState } from "react";

const V = process.env.NEXT_PUBLIC_FLAT_PREVIEW === "1" ? "video/" : "/video/";
export const HERO_POSTER = `${V}baty-hero-film-poster.webp`;

/**
 * Hero background film (Lavaux, graded like the site photography). The poster paints
 * first; the file is chosen after mount (720p on small screens or Save-Data, 1080p
 * otherwise) so it never competes with the LCP. No autoplay under reduced motion or Save-Data.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    v.src = `${V}baty-hero-film-${window.matchMedia("(max-width: 900px)").matches ? "720" : "1080"}.mp4?v=3`;
    v.play().then(() => { setReady(true); }).catch(() => setReady(false));
  }, []);
  return (
    <video ref={ref} className="hero2-video" poster={HERO_POSTER} muted loop playsInline preload="none" aria-hidden="true" data-on={ready} />
  );
}

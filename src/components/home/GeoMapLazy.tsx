"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

/** Same proportions as the map's viewBox (650 + 56) × (850 + 56): no layout shift on load. */
const Placeholder = () => <div className="gm gm-ph" style={{ aspectRatio: "706 / 906" }} aria-hidden="true" />;
const GeoMap = dynamic(() => import("./GeoMap").then((m) => m.GeoMap), { ssr: false, loading: Placeholder });

/**
 * The ~55 KB map geometry is fetched only when the chapter approaches the viewport,
 * instead of being inlined (twice: HTML + RSC payload) in the homepage document.
 */
export function GeoMapLazy() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="gm-wrap">{show ? <GeoMap /> : <Placeholder />}</div>;
}

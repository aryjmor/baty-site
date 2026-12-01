"use client";
import { useEffect, useRef } from "react";

/** Words brighten as the paragraph crosses the viewport (scrubbed, native scroll, no pinning). */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(el.querySelectorAll(".w"), { opacity: 0.35 }, { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "center 50%", scrub: 0.6 } });
      }, el);
    })();
    return () => ctx?.revert();
  }, []);
  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => <span key={i} className="w">{w} </span>)}
    </p>
  );
}

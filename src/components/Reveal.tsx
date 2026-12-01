"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Adds `.is-in` to [data-reveal]/[data-mask] elements as they enter the viewport. CSS does the rest. */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.classList.add("js");
    (window as unknown as { __rv?: boolean }).__rv = true;
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in), [data-mask]:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }),
      { rootMargin: "0px 0px 12% 0px", threshold: 0 },
    );
    els.forEach((e) => io.observe(e));
    // Elements rendered later (results, steps, panels) are observed too, so none stays hidden or blurred.
    const mo = new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => {
        if (!(n instanceof HTMLElement)) return;
        const found = [n, ...Array.from(n.querySelectorAll<HTMLElement>("[data-reveal], [data-mask]"))].filter((e) => (e.hasAttribute("data-reveal") || e.hasAttribute("data-mask")) && !e.classList.contains("is-in"));
        found.forEach((e) => io.observe(e));
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
  return null;
}

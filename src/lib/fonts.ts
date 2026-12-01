import localFont from "next/font/local";

/** Self-hosted, subset (latin) open-source fonts — sans-serif only (no serif in headings, by brief) — SIL OFL. See docs/DESIGN_SYSTEM.md. */
export const sans = localFont({ src: "../fonts/InterTight-Var.woff2", variable: "--f-sans", weight: "300 700", display: "swap" });
export const mono = localFont({ src: "../fonts/GeistMono-Var.woff2", variable: "--f-mono", weight: "300 600", display: "swap", preload: false });

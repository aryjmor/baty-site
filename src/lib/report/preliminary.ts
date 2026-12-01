import "server-only";
import path from "node:path";
import PDFDocument from "pdfkit";
import type { AddressAnalysis } from "@/lib/data/analysis-types";
import { DIMENSIONS, type Dimension, type Indicator } from "@/lib/scoring/types";
import { site } from "@/lib/site";

/**
 * BATY preliminary reading — automatic PDF built from the same public-data analysis shown
 * on screen. Two A4 pages: the five dimensions with provenance, then what remains to be
 * verified, method, sources and the next step. Nothing here is measured on site.
 */
const C = { ink: "#20221F", muted: "#5B5D56", line: "#D9D7D0", stone: "#F4F3EF", forest: "#465748", clay: "#84644A" };
const NAMES: Record<Dimension, string> = { silence: "Silence", light: "Lumière", nature: "Nature", time: "Temps", comfort: "Confort" };
const QUESTIONS: Record<Dimension, string> = {
  silence: "Comment dormirez-vous ?",
  light: "Comment commencerez-vous vos journées ?",
  nature: "Qu'y aura-t-il derrière votre porte ?",
  time: "Combien de temps passerez-vous dans les transports ?",
  comfort: "Comment vous sentirez-vous chez vous ?",
};
const ON_SITE: Record<Dimension, string> = {
  silence: "Le bruit dans les chambres, fenêtres fermées et ouvertes, à l'heure de pointe et la nuit.",
  light: "L'ensoleillement réel de l'étage et des pièces de vie, ombres portées des bâtiments voisins.",
  nature: "Les chemins réellement praticables à pied, la qualité des espaces verts proches.",
  time: "Vos trajets porte-à-porte vers vos propres destinations, aux heures où vous vous déplacez.",
  comfort: "L'état de l'enveloppe, du chauffage et des fenêtres ; les travaux votés ou à prévoir.",
};
const CONF: Record<string, string> = { high: "confiance élevée", medium: "confiance moyenne", low: "confiance faible" };

const F = (f: string) => path.join(process.cwd(), "src", "fonts", "pdf", f);
const W = 595.28, H = 841.89, M = 48, CW = W - 2 * M;

function fmt(v: Indicator) {
  if (v.value === null) return "—";
  if (v.id === "comfort.period" || v.id === "comfort.energy") return v.note ?? String(v.value);
  return `${v.value}${v.unit ? " " + v.unit : ""}`;
}

export function preliminaryFileName(a: AddressAnalysis) {
  const slug = a.address.label.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60).toLowerCase();
  return `BATY-lecture-preliminaire-${slug || "adresse"}.pdf`;
}

export async function buildPreliminaryPdf(a: AddressAnalysis): Promise<Buffer> {
  const doc = new PDFDocument({ size: "A4", margin: 0, bufferPages: true, info: { Title: `BATY — Lecture préliminaire — ${a.address.label}`, Author: "BATY", Subject: "Lecture préliminaire d'une adresse", Creator: "baty.ch" } });
  doc.registerFont("sans", F("InterTight-400.ttf"));
  doc.registerFont("light", F("InterTight-300.ttf"));
  doc.registerFont("medium", F("InterTight-500.ttf"));
  doc.registerFont("mono", F("GeistMono-400.ttf"));
  const chunks: Buffer[] = [];
  doc.on("data", (c: Buffer) => chunks.push(c));
  const done = new Promise<Buffer>((res) => doc.on("end", () => res(Buffer.concat(chunks))));

  const date = new Date(a.generatedAt).toLocaleDateString("fr-CH", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Zurich" });
  const mono = (t: string, x: number, y: number, o: PDFKit.Mixins.TextOptions & { color?: string; size?: number } = {}) =>
    doc.font("mono").fontSize(o.size ?? 7.5).fillColor(o.color ?? C.muted).text(t.toUpperCase(), x, y, { characterSpacing: 0.4, ...o });
  const rule = (y: number, color = C.line) => doc.moveTo(M, y).lineTo(W - M, y).lineWidth(0.6).strokeColor(color).stroke();
  const ensure = (h: number) => { if (doc.y + h > H - 70) { doc.addPage(); doc.y = M + 30; } };

  // ── Page 1 — header ───────────────────────────────────────────
  doc.font("medium").fontSize(20).fillColor(C.ink).text("BATY", M, M - 4, { characterSpacing: -0.4 });
  mono(`Lecture préliminaire · ${date}`, M, M + 4, { width: CW, align: "right" });
  rule(M + 28, C.ink);
  if (a.mode === "demo") {
    doc.rect(M, M + 38, CW, 22).fill(C.stone);
    mono("Exemple — données fictives : ce document ne décrit aucune adresse réelle", M + 10, M + 45.5, { color: C.clay });
  }
  let y = M + (a.mode === "demo" ? 74 : 46);
  mono("Adresse analysée", M, y);
  doc.font("sans").fontSize(24).fillColor(C.ink).text(a.address.label, M, y + 14, { width: CW * 0.68, lineGap: -2 });
  const ctx = [a.context.commune && `Commune : ${a.context.commune}`, a.context.altitude && `Altitude : ${a.context.altitude} m`].filter(Boolean).join("   ·   ");
  if (ctx) mono(String(ctx), M, doc.y + 6);

  // Living Score (right column)
  const score = a.living.score;
  mono("Living Score indicatif", W - M - 150, y, { width: 150, align: "right" });
  doc.font("light").fontSize(score === null ? 16 : 54).fillColor(C.clay).text(score === null ? "Données insuffisantes" : String(score), W - M - 150, y + 12, { width: 150, align: "right" });
  if (score !== null) mono("/ 100", W - M - 150, y + 72, { width: 150, align: "right" });

  // Signature profile
  y = Math.max(doc.y, y + 92) + 18;
  const sx = M, sw = CW, sh = 70, base = y + sh;
  const pts = DIMENSIONS.map((d, i) => ({ d, x: sx + 20 + (i * (sw - 40)) / 4, s: a.living.dimensions[d].score }));
  doc.moveTo(sx, base).lineTo(sx + sw, base).lineWidth(0.6).strokeColor(C.line).stroke();
  const known = pts.filter((p) => p.s !== null);
  if (known.length > 1) {
    const py = (s: number) => base - (s / 100) * sh;
    doc.moveTo(known[0]!.x, base);
    known.forEach((p, i) => {
      if (i === 0) doc.lineTo(p.x, py(p.s!));
      else { const q = known[i - 1]!; const mx = (q.x + p.x) / 2; doc.bezierCurveTo(mx, py(q.s!), mx, py(p.s!), p.x, py(p.s!)); }
    });
    doc.lineTo(known[known.length - 1]!.x, base).closePath().fillOpacity(0.08).fill(C.forest).fillOpacity(1);
    doc.moveTo(known[0]!.x, py(known[0]!.s!));
    known.slice(1).forEach((p, i) => { const q = known[i]!; const mx = (q.x + p.x) / 2; doc.bezierCurveTo(mx, py(q.s!), mx, py(p.s!), p.x, py(p.s!)); });
    doc.lineWidth(1.2).strokeColor(C.forest).stroke();
  }
  pts.forEach((p) => {
    if (p.s !== null) doc.circle(p.x, base - (p.s / 100) * sh, 2.6).fill(C.forest);
    else doc.circle(p.x, base, 2.6).lineWidth(0.8).strokeColor(C.muted).stroke();
    mono(`${NAMES[p.d]} ${p.s ?? "—"}`, p.x - 40, base + 8, { width: 80, align: "center" });
  });

  // Five dimensions
  doc.y = base + 34;
  rule(doc.y, C.ink);
  doc.y += 10;
  DIMENSIONS.forEach((d, i) => {
    const s = a.living.dimensions[d];
    ensure(70);
    const top = doc.y;
    mono(`0${i + 1}`, M, top + 3);
    doc.font("medium").fontSize(12).fillColor(C.ink).text(NAMES[d], M + 24, top, { width: 120 });
    doc.font("sans").fontSize(8.5).fillColor(C.muted).text(QUESTIONS[d], M + 24, top + 16, { width: 130 });
    doc.font("light").fontSize(20).fillColor(s.score === null ? C.muted : C.clay).text(s.score === null ? "—" : String(s.score), W - M - 60, top - 2, { width: 60, align: "right" });
    let iy = top;
    const ix = M + 170, iw = CW - 170 - 70;
    if (s.score === null) { doc.font("sans").fontSize(8.5).fillColor(C.ink).text("Données insuffisantes — aucun score n'est attribué.", ix, iy, { width: iw }); iy = doc.y + 4; }
    s.indicators.forEach((ind) => {
      doc.font("sans").fontSize(8.5).fillColor(C.ink).text(`${ind.label} : `, ix, iy, { width: iw, continued: true }).font("medium").text(fmt(ind));
      doc.font("mono").fontSize(6.5).fillColor(C.muted).text(`${ind.source}${ind.sourceDate ? " · " + ind.sourceDate : ""} · ${CONF[ind.confidence]} · ${ind.verification === "verified" ? "vérifié" : "estimé"}`, ix, doc.y + 1, { width: iw });
      iy = doc.y + 5;
    });
    if (s.missing.length) { doc.font("sans").fontSize(7.5).fillColor(C.muted).text(`Non disponible en ligne : ${s.missing.join(" · ")}.`, ix, iy, { width: iw }); iy = doc.y + 4; }
    doc.y = Math.max(iy, top + 40) + 6;
    rule(doc.y);
    doc.y += 10;
  });

  // ── Page 2 — what remains, method, next step ──────────────────
  doc.addPage();
  doc.y = M;
  mono("Ce qui reste à vérifier", M, doc.y);
  doc.font("sans").fontSize(18).fillColor(C.ink).text("Ce que les données publiques ne disent pas encore.", M, doc.y + 12, { width: CW * 0.8 });
  doc.y += 12;
  DIMENSIONS.forEach((d) => {
    ensure(36);
    const t = doc.y;
    doc.font("medium").fontSize(9.5).fillColor(C.ink).text(NAMES[d], M, t, { width: 90 });
    doc.font("sans").fontSize(9.5).fillColor(C.muted).text(ON_SITE[d], M + 100, t, { width: CW - 100 });
    doc.y += 8;
  });

  doc.y += 10; rule(doc.y); doc.y += 14;
  mono("Méthode", M, doc.y);
  doc.font("sans").fontSize(9).fillColor(C.ink).text(
    `Chaque dimension est notée de 0 à 100 à partir d'indicateurs publics modélisés à l'échelle du bâtiment ou du territoire, puis pondérée en Living Score (méthode ${a.living.method}). Une dimension sans donnée fiable n'est jamais notée. ${a.living.available}/5 dimensions disponibles pour cette adresse.`,
    M, doc.y + 12, { width: CW, lineGap: 1.5 },
  );

  const sources = [...new Map(DIMENSIONS.flatMap((d) => a.living.dimensions[d].indicators).map((i) => [i.source, i.sourceUrl])).entries()];
  if (sources.length) {
    doc.y += 12;
    mono("Sources", M, doc.y);
    doc.y += 12;
    sources.forEach(([name, url]) => {
      doc.font("sans").fontSize(8.5).fillColor(C.ink).text(`— ${name}`, M, doc.y, { width: CW, continued: !!url });
      if (url) doc.fillColor(C.forest).text(`  ${url}`, { link: url, underline: false });
      doc.y += 2;
    });
  }

  doc.y += 12; rule(doc.y); doc.y += 14;
  mono("Avertissement", M, doc.y);
  doc.font("sans").fontSize(8).fillColor(C.muted).text(a.disclaimer, M, doc.y + 12, { width: CW, lineGap: 1.2 });

  // Next step
  const by = Math.max(doc.y + 24, H - 250);
  doc.rect(M, by, CW, 150).fill(C.ink);
  mono("Aller plus loin", M + 22, by + 20, { color: "#C9D3C3" });
  doc.font("sans").fontSize(17).fillColor("#ECE9E1").text("Avant de faire une offre, une analyse BATY Expertise vérifie sur place ce que cette lecture ne peut pas mesurer.", M + 22, by + 36, { width: CW - 44, lineGap: 1 });
  doc.font("sans").fontSize(9).fillColor("#B9BDB3").text("Environnement, bâtiment, documents et prix, avec une recommandation écrite : acheter, négocier ou renoncer.", M + 22, doc.y + 8, { width: CW - 44 });
  doc.font("medium").fontSize(10).fillColor("#ECE9E1").text(`${site.url.replace("https://", "")}/fr/services   ·   ${site.legal.email}`, M + 22, by + 120, { link: `${site.url}/fr/services` });

  // Footer on every page
  const range = doc.bufferedPageRange();
  for (let p = range.start; p < range.start + range.count; p++) {
    doc.switchToPage(p);
    doc.moveTo(M, H - 40).lineTo(W - M, H - 40).lineWidth(0.6).strokeColor(C.line).stroke();
    doc.font("mono").fontSize(6.5).fillColor(C.muted).text(`BATY · ${site.legal.address} · baty.ch`.toUpperCase(), M, H - 32, { width: CW - 60, lineBreak: false });
    doc.font("mono").fontSize(6.5).fillColor(C.muted).text(`${p + 1} / ${range.count}`, W - M - 60, H - 32, { width: 60, align: "right", lineBreak: false });
  }
  doc.end();
  return done;
}

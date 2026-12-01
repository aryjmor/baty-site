# TYSHA — reverse engineering (rendered site, 1 Dec 2026)

Inspected in Chrome at 1200×880 (tyshahello.win, "TYSHA — Architecture of silence", Awwwards nominee). Desktop only; mobile not inspected. No access limitation other than that. Page height ≈ 16 000 px, 14 sections, 10 numbered chapters, native scroll (no Lenis, no global GSAP — custom vanilla scripts `fx.js`, `home.js`, `live.js`). Fonts: Instrument Serif (headlines), Inter Tight (body), Geist Mono (labels).

## What actually makes it work

1. **One metric carries the whole story.** A decibel figure sits in the top-right of every chapter and *falls* as you scroll: 68 → 62 → 55 → 49 → 44 → 40 → 33 → 25 dB ("NOW: 25 DB · WELCOME HOME" in the footer). The page is a descent into silence; the number is the plot.
2. **Chapter bar as wayfinding.** Every chapter opens with `0X / 10 · NAME` (mono, with a scramble-to-text effect) on the left and the live metric on the right. A thin vertical axis runs down the middle of light chapters, giving a two-column "drawing sheet".
3. **Statements, then proof.** Each chapter = one large serif statement ("Silence is not a location. It is a decision.") followed by a short factual paragraph and a measured proof (55 dB open-plan office / 40 city flat / 30 whisper / 25 dB TYSHA bedroom).
4. **Headlines resolve from blur.** Titles enter blurred and sharpen as they cross the viewport — the visual equivalent of noise becoming silence. Inline pill-shaped photographs sit *inside* the sentence and grow.
5. **Full-bleed photography with a caption bar.** Cinematic images (forest house, path to the lake) carry a mono caption strip: `WHICH PLOT · WHICH WAY THE HOUSE TURNS · HOW THICK THE WALLS ARE · WHERE YOU SLEEP` and a "filename" (`FOREST_EDGE.JPG`). Technical, but human.
6. **"A day at Lull House, measured."** A full-bleed interior with a giant number (31 dB · 06:10) top-right and a five-step timeline along the bottom (06:10, 09:00, 14:30, 19:00, 23:40 — each with a caption and its dB). The photograph's light changes with the selected moment. This is the emotional peak.
7. **Process as five words + one promise.** "Five steps, one number." Silence audit → Concept → Design & acoustics → Construction → The first night.
8. **Conversion in the voice of the brand.** "Start with a quiet conversation." — CTA with explicit friction removal: "Three short steps, two minutes. We reply within two working days. No calls unless you ask."
9. **Footer as a place.** Two offices with live local time, "NOW: 25 DB — WELCOME HOME", oversized wordmark.

## What BATY takes (intelligence, not identity)

| TYSHA mechanism | BATY reinterpretation |
|---|---|
| Falling dB metric | The **Profil BATY** builds up chapter after chapter (0/5 → 5/5 dimensions), shown live in the header's chapter cell. |
| Chapter bar `0X / 10 · NAME` | Kept as BATY's chapter grammar (`01 / 10 · Le manifeste`), sans-serif/mono only. |
| Blur-to-sharp headlines | BATY uses its own **architectural mask**: lines rise out of a crop, images open from a framed window. |
| Inline pill photos | BATY keeps rectangular "plan" crops (2 px radius) that widen on scroll — architectural, not organic. |
| Proof list (55/40/30/25 dB) | "Ce que montre l'annonce / ce que BATY lit" — listing facts vs. lived facts. |
| Day timeline with giant number | "Imaginez une journée ici": full-bleed stage, giant time, one BATY metric per moment, bottom timeline. |
| Caption strip + filename | Hero and spreads carry a mono strip of the five dimensions and an `ILLUSTRATIF` mark (honest about generated imagery). |
| Friction-removal under CTA | "Deux à trois minutes. Sans inscription. Vous recevez votre profil immédiatement." — only claims BATY can keep. |

## What BATY deliberately does not take
Serif headlines (client preference: sans only), the warm-beige single surface (BATY alternates white / limestone / forest / night), the luxury-villa-only imagery (BATY must show apartments, city and village life too), and any measured claim BATY has not made (no "25 dB in your bedroom" promise).

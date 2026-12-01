# Design system — Quiet Intelligence

Files: `src/styles/globals.css` (tokens, base, components), `src/styles/chapters.css` (chapters & product UI).

## Tokens
- Palette: paper `#FFFFFF` (main background, client choice), limestone `#F4F3EF` (alternate sections), stone `#ECEBE6`, carbon `#20221F`, forest `#465748`, forest-deep `#2F3B31`, mineral `#A4A39A`, earth `#B6A18B`, night `#171D19` (+ night-2/3 for raised dark surfaces).
- Environments: `.env-paper`, `.env-limestone`, `.dark`, `.dark.env-forest` — sections alternate to follow the narrative (light → dark → light → forest → light → dark → limestone → dusk).
- Lines: `--line`/`--line-strong` are alpha mixes of the foreground (work on every surface).
- Type: Inter Tight only for headings and text (no serif, by client choice — emphasis = weight 300 + forest tone, class `.accent`), Geist Mono for measurements, coordinates, annotations. SIL OFL, self-hosted via `next/font/local` (latin subset). Fluid scale: display up to ~132 px hero / 168 px statements.
- Grid: 12 columns, gutter `clamp(1.25rem … 4rem)`; compositions deliberately alternate (split hero, inline-image manifesto, sticky tabs, asymmetric collection, sticky timeline).
- Radius 2 px everywhere; no shadows except the autocomplete popover.

## Components
`Signature` (Profil BATY), `Img` (art-directed frame: ratio, grain, mask reveal, illustrative caption), `PageHero` (breadcrumbs + JSON-LD), `LeadForm`, `AddressAnalyzer`, `LifestyleMatch`, `ServicePage`, chapter label `.chapter`, annotations `.annot`/`.mono`, badges `.badge-illus` (illustrative / demo / live), buttons `.btn`/`.btn-ghost`/`.link`.

## Motion
- Hero: CSS-only entrance (line rise, image unmask, annotation fade) so LCP never waits for JS.
- Reveals: IntersectionObserver + CSS (`[data-reveal]`, `[data-mask]`), safety fallback after 2.5 s.
- GSAP ScrollTrigger: manifesto words brighten with scroll (scrubbed, no pinning). Loaded dynamically.
- Signature contour draws; dimension diagrams trace; day timeline crossfades with clip-path; numbers tween.
- Native scrolling only. `prefers-reduced-motion` disables everything non-essential.

## Finishing checklist (Freshmilk "10 finitions")
See final report; applied: alpha borders, mask-faded horizontal tabs, dark-surface depth, svh with vh fallback, multiply grain.

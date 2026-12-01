# Localisation

- `src/i18n/config.ts`: `locales = fr, en, de`; `publishedLocales = fr`; localised slugs per route key (`routes`), helper `href(key, locale)`.
- `[locale]` root segment with `dynamicParams = false`: only published locales are generated; `/en` and `/de` return 404 until published (no untranslated pages indexed).
- hreflang is emitted for published locales + `x-default` (`src/lib/seo.ts`).
- The language switcher shows EN/DE as "in preparation" (disabled).

## Publishing EN / DE
1. Move page copy currently in components/content files into per-locale content modules (`src/content/{fr,en,de}/…`) — FR strings are already concentrated in `src/content/*` and page files.
2. For localised slugs (`/en/address-analysis`), add `rewrites` in `next.config.ts` mapping each localised slug to the FR folder, or duplicate route folders per locale.
3. Add the locale to `publishedLocales`; switcher, hreflang and sitemap follow.
4. German must be professionally localised for Switzerland (ss, not ß; Swiss terms), not machine-translated.

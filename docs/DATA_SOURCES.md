# Swiss data sources

All adapters live in `src/lib/data/providers.ts`. Each runs server-side, is time-boxed (4–9 s), cached 24 h (`next.revalidate`) and returns either indicators with provenance or an explicit status (`ok`, `empty`, `error`, `disabled`). No adapter ever invents a value. If **every** provider errors, `/api/address/analyze` returns 502 and the UI says so (with an optional, labelled demo).

Endpoints below were verified against live responses on **30 Nov 2026** (address: Rue de Carouge 50, 1205 Genève).

| Adapter | Endpoint | Key | Output | Status |
|---|---|---|---|---|
| Address search | `api3.geo.admin.ch/rest/services/api/SearchServer?type=locations&origins=address&sr=2056` | none | label, LV95 (E = `y`, N = `x`), WGS84, `featureId` (= EGID_EDID) | ✅ live |
| Noise — sonBASE (OFEV) | `wms.geo.admin.ch` **WMS GetFeatureInfo** on `ch.bafu.laerm-strassenlaerm_tag`, `…_nacht`, `ch.bafu.laerm-bahnlaerm_tag` (`INFO_FORMAT=application/json`, `value_0`) | none | Lr dB(A) day/night, rail day | ✅ live (the REST `identify` returns nothing on these rasters — use WMS) |
| Building — RegBL/GWR (OFS) | `…/MapServer/ch.bfs.gebaeude_wohnungs_register/{featureId}` | none | `gbaup` (period), `genh1` (heating energy), `gastw`, `ganzwhg`, `gexpdat` | ✅ live |
| Light — Sonnenfassade (OFEN) | `identify` on `ch.bfe.solarenergie-eignung-fassaden` | none | `mstrahlung` kWh/m²·an, `ausrichtung` (0 = S, −90 = E, +90 = W, ±180 = N) | ✅ live |
| Time — quality classes (ARE) | `identify` on `ch.are.gueteklassen_oev` | none | `klasse_fr` (A–D) | ✅ live |
| Time — stops (OFT/BAV) | `identify` on `ch.bav.haltestellen-oev`, tolerance 600 px ≈ 600 m, geojson **MultiPoint** | none | nearest stop name + distance | ✅ live |
| Nature — hydrography (swisstopo) | `identify` envelope ±1200 m on `ch.swisstopo.swisstlm3d-gewaessernetz` | none | nearest lake (objektart 101) / river (4); 100 = island, excluded | ✅ live |
| Nature — parks/forests (OSM) | Overpass, configurable `OVERPASS_URL` | none | nearest park/forest centre | ⚙️ disabled by default — the public instance must not carry production traffic (it returned 502 "at capacity" during testing). Self-host or use a commercial Overpass. |
| Altitude (swisstopo) | `api3.geo.admin.ch/rest/services/height?easting&northing` | none | metres | ✅ live |
| Commute routing | `transport.opendata.ch/v1/connections` | none | door-to-door journeys | 🔜 interface to add for personalised trips (endpoint reachable, fair-use limits apply) |

Note: with `geometryFormat=geojson`, geo.admin.ch returns attributes under `properties` (not `attributes`). The adapters handle both.

## Licensing
Federal geodata (geo.admin.ch) is open government data — free use with attribution ("© swisstopo / OFEV / OFEN / OFS / ARE / OFT"). Fair-use limits apply to the API; for high volume, request a dedicated access or cache aggressively. OpenStreetMap data is ODbL (attribution "© OpenStreetMap contributors").

## Not yet integrated (documented interfaces to add)
- **SITG Genève** (cantonal geodata: cadastral plots, zoning, cantonal noise registers, tree canopy) — ArcGIS REST services, open data; add an adapter for Geneva-specific accuracy.
- **Official cantonal datasets for Vaud** (geodata.vd.ch).
- **Property market data** — only through an authorised provider (e.g. Wüest Partner, IAZI, Fahrländer) under licence. **Never scrape** Homegate, ImmoScout24 or similar platforms.
- **Indoor measurements** (BATY on-site acoustic/light measurements) — model `verification: "verified"` already supported by the engine.

## Geography map (homepage chapter 05, /fr/geneve)
`src/content/geo-geneva.json` — communes (swissBOUNDARIES3D, 2026), Lake Geneva and Rhône/Arve (swissTLM3D), rail lines (OFT/BAV `ch.bav.schienennetz`), extracted from api3.geo.admin.ch on 30 Nov 2026 for the LV95 window E 2'486–2'512 km / N 1'108–1'142 km, simplified to ~30 m (Douglas–Peucker) and clipped. Rendered server-side as SVG (no map library, no tiles). Re-extract yearly or when commune boundaries change.

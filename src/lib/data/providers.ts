import "server-only";
import type { Indicator } from "@/lib/scoring/types";

/**
 * Swiss data adapters. Every adapter is independent, time-boxed and returns
 * either indicators with provenance or an explicit failure — never invented values.
 * Endpoints verified on 2026-11-30 (see docs/DATA_SOURCES.md).
 */
export type Point = { e: number; n: number; lat: number; lon: number };
export type ProviderStatus = { id: string; name: string; status: "ok" | "empty" | "error" | "disabled"; detail?: string };
export type ProviderResult = { status: ProviderStatus; indicators: Indicator[]; context?: Record<string, string | number | null> };

const GEO = "https://api3.geo.admin.ch/rest/services/api";
const UA = { "User-Agent": "BATY-Intelligence/0.1 (+https://baty.ch)" };
const WALK_M_PER_MIN = 80;

export async function fetchJson<T>(url: string, init: RequestInit = {}, timeoutMs = 6000): Promise<T> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetch(url, { ...init, headers: { ...UA, ...(init.headers ?? {}) }, signal: ctrl.signal, next: { revalidate: 86400 } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return (await r.json()) as T;
  } finally {
    clearTimeout(t);
  }
}

const identifyUrl = (p: Point, layer: string, tolerance: number, geometry = false) =>
  `${GEO}/MapServer/identify?geometryType=esriGeometryPoint&geometry=${p.e},${p.n}&sr=2056&layers=all:${layer}` +
  `&tolerance=${tolerance}&mapExtent=${p.e - 500},${p.n - 500},${p.e + 500},${p.n + 500}&imageDisplay=1000,1000,96` +
  `&returnGeometry=${geometry}&geometryFormat=geojson&lang=fr&limit=50`;

type IdentifyResult = { attributes?: Record<string, unknown>; properties?: Record<string, unknown>; geometry?: GeoJSONGeom };
type Identify = { results?: IdentifyResult[] };
/** geo.admin.ch returns `properties` with geometryFormat=geojson, `attributes` otherwise. */
const props = (r: IdentifyResult): Record<string, unknown> => r.properties ?? r.attributes ?? {};
type GeoJSONGeom = { type: string; coordinates: unknown };

const fail = (id: string, name: string, e: unknown): ProviderResult => ({
  status: { id, name, status: "error", detail: e instanceof Error ? e.message : String(e) },
  indicators: [],
});

/* ───────────── Address search (swisstopo) ───────────── */
export type AddressHit = { id: string; label: string; e: number; n: number; lat: number; lon: number; featureId?: string };

export async function searchAddress(q: string): Promise<AddressHit[]> {
  type R = { results: { id: number; attrs: { label: string; x: number; y: number; lat: number; lon: number; featureId?: string } }[] };
  const url = `${GEO}/SearchServer?searchText=${encodeURIComponent(q)}&type=locations&origins=address&limit=6&sr=2056`;
  const j = await fetchJson<R>(url, {}, 4000);
  return j.results.map((r) => ({
    id: String(r.id),
    label: r.attrs.label.replace(/<\/?b>/g, ""),
    e: r.attrs.y,
    n: r.attrs.x,
    lat: r.attrs.lat,
    lon: r.attrs.lon,
    featureId: r.attrs.featureId,
  }));
}

/* ───────────── Noise — OFEV sonBASE (WMS GetFeatureInfo) ───────────── */
async function noiseValue(p: Point, layer: string): Promise<number | null> {
  const bbox = [p.e - 50, p.n - 50, p.e + 50, p.n + 50].join(",");
  const url =
    `https://wms.geo.admin.ch/?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetFeatureInfo&LAYERS=${layer}&QUERY_LAYERS=${layer}` +
    `&CRS=EPSG:2056&BBOX=${bbox}&WIDTH=101&HEIGHT=101&I=50&J=50&INFO_FORMAT=application/json&FEATURE_COUNT=1`;
  const j = await fetchJson<{ features?: { properties?: { value_0?: string } }[] }>(url);
  const v = j.features?.[0]?.properties?.value_0;
  const n = v === undefined ? NaN : Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export async function noiseProvider(p: Point): Promise<ProviderResult> {
  const id = "sonbase", name = "OFEV — sonBASE (bruit routier et ferroviaire)";
  try {
    const [rd, rn, rail] = await Promise.all([
      noiseValue(p, "ch.bafu.laerm-strassenlaerm_tag"),
      noiseValue(p, "ch.bafu.laerm-strassenlaerm_nacht"),
      noiseValue(p, "ch.bafu.laerm-bahnlaerm_tag").catch(() => null),
    ]);
    const base = { dimension: "silence" as const, unit: "dB(A)", source: "OFEV / BAFU — sonBASE, via geo.admin.ch", sourceUrl: "https://map.geo.admin.ch/?layers=ch.bafu.laerm-strassenlaerm_tag", verification: "estimated" as const, confidence: "medium" as const };
    const indicators: Indicator[] = [];
    if (rd !== null) indicators.push({ ...base, id: "noise.road.day", label: "Bruit routier, jour (Lr)", value: rd, note: "Modélisation nationale au niveau des façades, résolution 10 m. Exposition extérieure estimée — pas une mesure intérieure." });
    if (rn !== null) indicators.push({ ...base, id: "noise.road.night", label: "Bruit routier, nuit (Lr)", value: rn });
    if (rail !== null) indicators.push({ ...base, id: "noise.rail.day", label: "Bruit ferroviaire, jour (Lr)", value: rail });
    return { status: { id, name, status: indicators.length ? "ok" : "empty" }, indicators };
  } catch (e) {
    return fail(id, name, e);
  }
}

/* ───────────── Building — RegBL / GWR (OFS) ───────────── */
const GBAUP: Record<number, string> = {
  8011: "avant 1919", 8012: "1919–1945", 8013: "1946–1960", 8014: "1961–1970", 8015: "1971–1980", 8016: "1981–1985",
  8017: "1986–1990", 8018: "1991–1995", 8019: "1996–2000", 8020: "2001–2005", 8021: "2006–2010", 8022: "2011–2015", 8023: "après 2015",
};
const GENH: Record<number, string> = {
  7500: "aucune", 7501: "air (pompe à chaleur)", 7510: "géothermie", 7511: "sonde géothermique", 7512: "registre géothermique", 7513: "eau (pompe à chaleur)",
  7520: "gaz", 7530: "mazout", 7540: "bois", 7541: "bois (bûches)", 7542: "bois (plaquettes)", 7543: "bois (pellets)", 7550: "rejets de chaleur",
  7560: "électricité", 7570: "solaire thermique", 7580: "chauffage à distance", 7581: "chauffage à distance (haute temp.)", 7582: "chauffage à distance (basse temp.)", 7598: "indéterminé", 7599: "autre",
};

export async function buildingProvider(featureId: string | undefined): Promise<ProviderResult> {
  const id = "gwr", name = "OFS — Registre fédéral des bâtiments et des logements";
  if (!featureId) return { status: { id, name, status: "empty", detail: "Aucun identifiant de bâtiment associé à l'adresse" }, indicators: [] };
  try {
    type R = { feature: { attributes: Record<string, number | string | null> } };
    const j = await fetchJson<R>(`${GEO}/MapServer/ch.bfs.gebaeude_wohnungs_register/${encodeURIComponent(featureId)}?lang=fr&returnGeometry=false`);
    const a = j.feature.attributes;
    const period = typeof a.gbaup === "number" ? a.gbaup : null;
    const energy = typeof a.genh1 === "number" ? a.genh1 : null;
    const base = { dimension: "comfort" as const, source: "OFS — RegBL, via geo.admin.ch", sourceUrl: "https://www.housing-stat.ch", sourceDate: typeof a.gexpdat === "string" ? a.gexpdat : undefined, verification: "estimated" as const, confidence: "low" as const };
    const indicators: Indicator[] = [];
    if (period !== null) indicators.push({ ...base, id: "comfort.period", label: "Période de construction", value: period, note: GBAUP[period] ?? "code inconnu" });
    if (energy !== null) indicators.push({ ...base, id: "comfort.energy", label: "Énergie de chauffage principale", value: energy, note: GENH[energy] ?? "code inconnu" });
    return {
      status: { id, name, status: indicators.length ? "ok" : "empty" },
      indicators,
      context: {
        commune: (a.ggdename as string) ?? null,
        periodLabel: period !== null ? (GBAUP[period] ?? null) : null,
        year: (a.gbauj as number) ?? null,
        floors: (a.gastw as number) ?? null,
        dwellings: (a.ganzwhg as number) ?? null,
        energyLabel: energy !== null ? (GENH[energy] ?? null) : null,
      },
    };
  } catch (e) {
    return fail(id, name, e);
  }
}

/* ───────────── Light — OFEN Sonnenfassade ───────────── */
const orientation = (deg: number) => {
  // BFE convention: 0 = south, -90 = east, +90 = west, ±180 = north.
  const names = ["SUD", "SUD-OUEST", "OUEST", "NORD-OUEST", "NORD", "NORD-EST", "EST", "SUD-EST"];
  const idx = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
  return names[idx]!;
};

export async function lightProvider(p: Point): Promise<ProviderResult> {
  const id = "sonnenfassade", name = "OFEN — Potentiel solaire des façades";
  try {
    const j = await fetchJson<Identify>(identifyUrl(p, "ch.bfe.solarenergie-eignung-fassaden", 10));
    const f = (j.results ?? []).map((r) => ({ m: Number(props(r).mstrahlung), a: Number(props(r).ausrichtung) })).filter((x) => Number.isFinite(x.m));
    if (!f.length) return { status: { id, name, status: "empty" }, indicators: [] };
    const best = f.reduce((a, b) => (b.m > a.m ? b : a));
    return {
      status: { id, name, status: "ok" },
      indicators: [
        { id: "light.facade.best", dimension: "light", label: "Rayonnement annuel, façade la mieux exposée", value: best.m, unit: "kWh/m²·an", source: "OFEN / BFE — sonnenfassade.ch, via geo.admin.ch", sourceUrl: "https://www.uvek-gis.admin.ch/BFE/sonnenfassade/", verification: "estimated", confidence: "medium", note: `Orientation ${orientation(best.a)}. Modèle à l'échelle du bâtiment, pas du logement.` },
      ],
      context: { lightOrientation: orientation(best.a) },
    };
  } catch (e) {
    return fail(id, name, e);
  }
}

/* ───────────── Time — ARE quality classes + BAV stops ───────────── */
const dist = (a: [number, number], b: [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]);

export async function transportProvider(p: Point): Promise<ProviderResult> {
  const id = "transport", name = "ARE — Classes de desserte · OFT — Arrêts des transports publics";
  try {
    const [cls, stops] = await Promise.all([
      fetchJson<Identify>(identifyUrl(p, "ch.are.gueteklassen_oev", 0)),
      fetchJson<Identify>(identifyUrl(p, "ch.bav.haltestellen-oev", 600, true)),
    ]);
    const klass = (cls.results?.[0] ? props(cls.results[0]).klasse_fr : undefined) as string | undefined;
    let nearest: { name: string; d: number } | null = null;
    for (const r of stops.results ?? []) {
      const g = r.geometry;
      const pts: [number, number][] = g?.type === "Point" ? [g.coordinates as [number, number]] : g?.type === "MultiPoint" ? (g.coordinates as [number, number][]) : [];
      const a = props(r);
      for (const c of pts) {
        const d = dist([p.e, p.n], c);
        if (!nearest || d < nearest.d) nearest = { name: String(a.name ?? a.label), d };
      }
    }
    const indicators: Indicator[] = [];
    if (klass) indicators.push({ id: "time.transport.class", dimension: "time", label: "Classe de desserte en transports publics", value: klass, source: "ARE — Niveaux de qualité de desserte, via geo.admin.ch", sourceUrl: "https://map.geo.admin.ch/?layers=ch.are.gueteklassen_oev", verification: "estimated", confidence: "high" });
    if (nearest) indicators.push({ id: "time.stop.walk", dimension: "time", label: "Arrêt le plus proche (à vol d'oiseau)", value: Math.max(1, Math.round(nearest.d / WALK_M_PER_MIN)), unit: "min à pied", source: "OFT / BAV — Arrêts des transports publics", verification: "estimated", confidence: "medium", note: `${nearest.name}, ≈ ${Math.round(nearest.d)} m. Distance à vol d'oiseau, cheminement réel plus long.` });
    return { status: { id, name, status: indicators.length ? "ok" : "empty" }, indicators, context: { stopName: nearest?.name ?? null, transportClass: klass ?? null } };
  } catch (e) {
    return fail(id, name, e);
  }
}

/* ───────────── Nature — swissTLM3D hydrography (+ optional OSM) ───────────── */
function minDistToGeom(pt: [number, number], g: GeoJSONGeom | undefined): number {
  if (!g) return Infinity;
  const lines: [number, number][][] =
    g.type === "LineString" ? [g.coordinates as [number, number][]] :
    g.type === "MultiLineString" ? (g.coordinates as [number, number][][]) :
    g.type === "Polygon" ? (g.coordinates as [number, number][][]) :
    g.type === "MultiPolygon" ? (g.coordinates as [number, number][][][]).flat() : [];
  let best = Infinity;
  for (const line of lines) for (let i = 0; i < line.length - 1; i++) {
    const [a, b] = [line[i]!, line[i + 1]!];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((pt[0] - a[0]) * dx + (pt[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, dist(pt, [a[0] + t * dx, a[1] + t * dy]));
  }
  return best;
}

export async function natureProvider(p: Point): Promise<ProviderResult> {
  const id = "nature", name = "swisstopo — swissTLM3D Hydrographie · OpenStreetMap (optionnel)";
  const indicators: Indicator[] = [];
  const statuses: string[] = [];
  try {
    const r = 1200;
    const url = `${GEO}/MapServer/identify?geometryType=esriGeometryEnvelope&geometry=${p.e - r},${p.n - r},${p.e + r},${p.n + r}&sr=2056&layers=all:ch.swisstopo.swisstlm3d-gewaessernetz&tolerance=0&returnGeometry=true&geometryFormat=geojson&lang=fr&limit=30`;
    const j = await fetchJson<Identify>(url);
    let best: { name: string; d: number } | null = null;
    for (const f of j.results ?? []) {
      if (Number(props(f).objektart) === 100) continue; // 100 = island/rock in a lake, not water access
      const d = minDistToGeom([p.e, p.n], f.geometry);
      if (!best || d < best.d) best = { name: String(props(f).name || "cours d'eau").split(" | ")[0]!, d };
    }
    if (best && best.d < r) indicators.push({ id: "nature.water.walk", dimension: "nature", label: "Lac ou cours d'eau le plus proche", value: Math.max(1, Math.round(best.d / WALK_M_PER_MIN)), unit: "min à pied", source: "swisstopo — swissTLM3D, via geo.admin.ch", verification: "estimated", confidence: "medium", note: `${best.name}, ≈ ${Math.round(best.d)} m à vol d'oiseau.` });
  } catch (e) {
    statuses.push("hydrographie: " + (e instanceof Error ? e.message : String(e)));
  }
  const overpass = process.env.OVERPASS_URL;
  if (overpass) {
    try {
      const q = `[out:json][timeout:10];(way["leisure"="park"](around:1500,${p.lat},${p.lon});way["landuse"="forest"](around:1500,${p.lat},${p.lon});way["natural"="wood"](around:1500,${p.lat},${p.lon}););out center 40;`;
      const j = await fetchJson<{ elements: { center?: { lat: number; lon: number }; tags?: { name?: string } }[] }>(overpass, { method: "POST", body: "data=" + encodeURIComponent(q), headers: { "Content-Type": "application/x-www-form-urlencoded" } }, 9000);
      const m = (lat: number, lon: number) => Math.hypot((lat - p.lat) * 111_320, (lon - p.lon) * 111_320 * Math.cos((p.lat * Math.PI) / 180));
      const near = j.elements.filter((e) => e.center).map((e) => ({ name: e.tags?.name ?? "espace vert", d: m(e.center!.lat, e.center!.lon) })).sort((a, b) => a.d - b.d)[0];
      if (near) indicators.push({ id: "nature.green.walk", dimension: "nature", label: "Parc ou forêt le plus proche (centre)", value: Math.max(1, Math.round(near.d / WALK_M_PER_MIN)), unit: "min à pied", source: "© contributeurs OpenStreetMap (ODbL)", verification: "estimated", confidence: "low", note: `${near.name}. Distance au centre de la surface — l'accès réel peut être plus proche.` });
    } catch (e) {
      statuses.push("OSM: " + (e instanceof Error ? e.message : String(e)));
    }
  }
  return { status: { id, name, status: indicators.length ? "ok" : statuses.length ? "error" : "empty", detail: statuses.join(" · ") || undefined }, indicators };
}

/* ───────────── Context — altitude ───────────── */
export async function heightProvider(p: Point): Promise<ProviderResult> {
  try {
    const j = await fetchJson<{ height: string }>(`${GEO.replace("/api", "")}/height?easting=${p.e}&northing=${p.n}`);
    return { status: { id: "height", name: "swisstopo — Altitude (MNT)", status: "ok" }, indicators: [], context: { altitude: Math.round(Number(j.height)) } };
  } catch (e) {
    return fail("height", "swisstopo — Altitude (MNT)", e);
  }
}

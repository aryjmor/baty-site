import { NextResponse, type NextRequest } from "next/server";

/**
 * Back-office guard (HTTP Basic over HTTPS, role-based).
 * ADMIN_USERS="email:sha256hex:role,email2:sha256hex:role" — roles: admin | advisor.
 * With no ADMIN_USERS configured the back office is closed (fail closed).
 * Upgrade path: Supabase Auth + RLS roles (docs/BACK_OFFICE.md).
 */
async function sha256(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
const deny = () => new NextResponse("Authentification requise", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="BATY back-office", charset="UTF-8"' } });

/** Canonical host: www.baty.ch → baty.ch (308, path and query preserved). */
function wwwRedirect(req: NextRequest) {
  const host = (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "").split(",")[0]!.trim().toLowerCase().replace(/:\d+$/, "");
  if (!host.startsWith("www.")) return null;
  return NextResponse.redirect(`https://${host.slice(4)}${req.nextUrl.pathname}${req.nextUrl.search}`, 308);
}
/**
 * Legacy www.baty.ch (WordPress, interior-design studio — unrelated business, Sept 2026 export:
 * 9 indexed pages). Equivalent intent → 308 to the new page; no equivalent → 410 Gone, so
 * Google drops them quickly instead of treating home redirects as soft 404s.
 */
const LEGACY_REDIRECTS: Record<string, string> = {
  "/contacter-architecte-dinterieur-geneve": "/fr/contact",
  "/contact": "/fr/contact",
  "/sitemap_index.xml": "/sitemap.xml",
  "/wp-sitemap.xml": "/sitemap.xml",
  "/page-sitemap.xml": "/sitemap.xml",
  "/post-sitemap.xml": "/sitemap.xml",
};
const LEGACY_GONE = new Set([
  "/amenagement-commercial-a-geneve", "/amenagement-exterieur-geneve", "/amenagement-bureaux-geneve",
  "/architecte-interieur-pour-hotel", "/architecte-interieur-geneve", "/architecte-interieur-lausanne",
  "/amenagement-restaurant-geneve", "/architecte-interieur-restaurant", "/blog", "/feed", "/comments/feed",
]);
function legacy(req: NextRequest) {
  const raw = req.nextUrl.pathname;
  const path = raw.length > 1 ? raw.replace(/\/+$/, "") : raw;
  const to = LEGACY_REDIRECTS[path];
  if (to) return NextResponse.redirect(`https://baty.ch${to}`, 308);
  if (LEGACY_GONE.has(path) || /^\/(wp-|xmlrpc\.php|category\/|tag\/|author\/)/.test(path)) {
    return new NextResponse(
      '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page retirée — BATY</title><body style="font-family:system-ui;padding:3rem;max-width:40rem;line-height:1.5"><h1>Cette page n\'existe plus.</h1><p>BATY est désormais un conseil immobilier indépendant côté acquéreur à Genève.</p><p><a href="https://baty.ch/fr">Découvrir BATY →</a></p></body></html>',
      { status: 410, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } },
    );
  }
  return null;
}
const isBackOffice = (path: string) => path === "/admin" || path.startsWith("/admin/") || path.startsWith("/api/admin/");

export async function proxy(req: NextRequest) {
  const redirect = wwwRedirect(req);
  if (redirect) return redirect;
  const old = legacy(req);
  if (old) return old;
  if (!isBackOffice(req.nextUrl.pathname)) return NextResponse.next();
  const users = (process.env.ADMIN_USERS ?? "").split(",").map((u) => u.trim()).filter(Boolean).map((u) => { const [email, hash, role] = u.split(":"); return { email, hash, role }; });
  if (!users.length) return new NextResponse("Back-office non configuré (ADMIN_USERS).", { status: 503 });
  const h = req.headers.get("authorization");
  if (!h?.startsWith("Basic ")) return deny();
  const [email, ...rest] = atob(h.slice(6)).split(":");
  const pw = rest.join(":");
  const hash = await sha256(pw);
  const user = users.find((u) => u.email === email && u.hash && safeEqual(u.hash, hash));
  if (!user || (user.role !== "admin" && user.role !== "advisor")) return deny();
  const headers = new Headers(req.headers);
  headers.set("x-baty-user", user.email!);
  headers.set("x-baty-role", user.role);
  const res = NextResponse.next({ request: { headers } });
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };

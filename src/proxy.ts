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
const isBackOffice = (path: string) => path === "/admin" || path.startsWith("/admin/") || path.startsWith("/api/admin/");

export async function proxy(req: NextRequest) {
  const redirect = wwwRedirect(req);
  if (redirect) return redirect;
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

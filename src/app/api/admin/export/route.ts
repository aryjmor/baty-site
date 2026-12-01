import { NextResponse, type NextRequest } from "next/server";
import { listLeads } from "@/lib/leads/store";

export const dynamic = "force-dynamic";
const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function GET(req: NextRequest) {
  if (req.headers.get("x-baty-role") !== "admin") return NextResponse.json({ error: "forbidden" }, { status: 403 });
  let leads;
  try { leads = await listLeads(); } catch { return NextResponse.json({ error: "storage_unavailable" }, { status: 503 }); }
  const csv = ["id,created_at,source,status,first_name,email,phone,summary", ...leads.map((l) => [l.id, l.createdAt, l.source, l.status, l.firstName, l.email, l.phone, l.summary].map(esc).join(","))].join("\n");
  return new NextResponse("﻿" + csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="baty-leads-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" } });
}

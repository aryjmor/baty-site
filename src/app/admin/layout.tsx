import type { Metadata } from "next";
import "@/styles/globals.css";
import "@/styles/chapters.css";
import { sans, mono } from "@/lib/fonts";

export const metadata: Metadata = { title: "BATY — Back-office", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CH" className={`${sans.variable} ${mono.variable}`}>
      <body className="admin">{children}</body>
    </html>
  );
}

"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics/track";
export function PropertyView({ slug }: { slug: string }) {
  useEffect(() => track("property_viewed", { slug }), [slug]);
  return null;
}

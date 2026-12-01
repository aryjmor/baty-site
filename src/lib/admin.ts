import "server-only";
import { headers } from "next/headers";

export async function currentStaff() {
  const h = await headers();
  const email = h.get("x-baty-user"), role = h.get("x-baty-role");
  if (!email || (role !== "admin" && role !== "advisor")) throw new Error("Unauthorized");
  return { email, role: role as "admin" | "advisor" };
}

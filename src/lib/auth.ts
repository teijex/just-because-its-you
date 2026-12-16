import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const COOKIE = "jbiy_admin";

export function sessionToken() {
  const pw = process.env.ADMIN_PASSWORD ?? "";
  return createHmac("sha256", pw).update("jbiy-admin-session").digest("hex");
}

export function passwordMatches(input: string) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return false;
  const a = createHmac("sha256", "compare").update(input).digest();
  const b = createHmac("sha256", "compare").update(pw).digest();
  return timingSafeEqual(a, b);
}

export function isAdmin() {
  if (!process.env.ADMIN_PASSWORD) return false;
  const value = cookies().get(COOKIE)?.value;
  if (!value) return false;
  const a = Buffer.from(value);
  const b = Buffer.from(sessionToken());
  return a.length === b.length && timingSafeEqual(a, b);
}

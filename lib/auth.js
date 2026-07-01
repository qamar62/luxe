import { cookies } from "next/headers";
import crypto from "crypto";

export const AUTH_COOKIE = "luxe_admin";

// Derive a stateless token from the password so the raw password
// is never stored in the browser cookie.
export function tokenFor(password) {
  return crypto
    .createHash("sha256")
    .update(String(password))
    .digest("hex");
}

// Server-side check used by protected pages and API routes.
export function isAuthed() {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return false;
  const cookie = cookies().get(AUTH_COOKIE)?.value;
  return !!cookie && cookie === tokenFor(pw);
}

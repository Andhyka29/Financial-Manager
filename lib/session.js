import { createHmac } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "finance_session";

function base64Url(input) {
  return Buffer.from(input).toString("base64url");
}

function sign(payload) {
  const secret = process.env.SESSION_SECRET || "dev-secret-change-me";
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createSessionToken(user) {
  const payload = base64Url(
    JSON.stringify({
      id: user.id,
      name: user.name,
      email: user.email,
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7
    })
  );
  return `${payload}.${sign(payload)}`;
}

export function readSessionToken(token) {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || sign(payload) !== signature) return null;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return session.exp > Date.now() ? session : null;
  } catch {
    return null;
  }
}

export function setSession(user) {
  cookies().set(SESSION_COOKIE, createSessionToken(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
}

export function clearSession() {
  cookies().delete(SESSION_COOKIE);
}

export function getCurrentUser() {
  return readSessionToken(cookies().get(SESSION_COOKIE)?.value);
}

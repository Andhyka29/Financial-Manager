import { NextResponse } from "next/server";

const SESSION_COOKIE = "finance_session";
const protectedRoutes = ["/dashboard", "/transactions"];
const authRoutes = ["/login", "/register"];

function base64UrlToBytes(value) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
}

function bytesToBase64Url(bytes) {
  const binary = String.fromCharCode(...new Uint8Array(bytes));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function verifySession(token) {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const secret = process.env.SESSION_SECRET || "dev-secret-change-me";
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const expected = bytesToBase64Url(
    await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload))
  );

  if (expected !== signature) return null;

  try {
    const session = JSON.parse(new TextDecoder().decode(base64UrlToBytes(payload)));
    return session.exp > Date.now() ? session : null;
  } catch {
    return null;
  }
}

export async function middleware(request) {
  const pathname = request.nextUrl.pathname;
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  if (isProtected && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isAuthRoute && session) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (pathname === "/") {
    return NextResponse.redirect(new URL(session ? "/dashboard" : "/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/transactions/:path*", "/login", "/register"]
};

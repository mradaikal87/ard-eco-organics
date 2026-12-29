// ARD WebOps — Recommended Next.js Security Middleware Template
// Review and move/merge into your active middleware.ts after testing.
import { NextResponse, type NextRequest } from "next/server";

export function securityMiddleware(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  // Enforce server-side authentication on protected API & admin routes here.
  void request;
  return response;
}

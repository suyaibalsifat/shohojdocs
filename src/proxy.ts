import { NextRequest, NextResponse } from "next/server";
import { readRole } from "@/lib/auth";

export function proxy(req: NextRequest) {
  if (readRole(req.cookies.get("session")?.value) !== "ADMIN")
    return NextResponse.redirect(new URL("/login", req.url));
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };

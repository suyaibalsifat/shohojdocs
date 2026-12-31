import { NextRequest, NextResponse } from "next/server";
import { signSession } from "@/lib/auth";
import { limited } from "@/lib/guard";

// Public demo accounts for judges. They hold no real data.
const USERS = [
  { email: "admin@shohojdocs.org", pass: "ShohojAdmin26!", role: "ADMIN" },
  { email: "citizen@shohojdocs.org", pass: "CitizenDemo26!", role: "CITIZEN" },
];

export async function POST(req: NextRequest) {
  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(`login:${clientIp}`, 30)) {
    return NextResponse.json(
      { error: "Too many attempts. Wait a minute." },
      { status: 429 },
    );
  }

  const body = await req.json().catch(() => null);
  const user = USERS.find(
    (u) => u.email === body?.email && u.pass === body?.password,
  );
  if (!user) {
    return NextResponse.json(
      { error: "Invalid credentials." },
      { status: 401 },
    );
  }

  try {
    const token = signSession(user.role);
    const isHttps =
      req.nextUrl.protocol === "https:" ||
      req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() === "https";

    const res = NextResponse.json({ role: user.role });
    res.cookies.set("session", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 8 * 3600,
    });
    return res;
  } catch (err) {
    console.error("Login config error:", err);
    return NextResponse.json(
      { error: "AUTH_SECRET is not set in .env.local / host." },
      { status: 500 },
    );
  }
}

import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase-admin";

const SESSION_COOKIE = "session";
const MAX_AGE = 60 * 60 * 24 * 5; // 5 dias

export async function POST(req: NextRequest) {
  const { idToken } = await req.json();

  try {
    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn: MAX_AGE * 1000,
    });

    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: MAX_AGE,
      path: "/",
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }
}

export async function DELETE() {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE)?.value;

  if (session) {
    try {
      const { sub } = await adminAuth.verifySessionCookie(session);
      await adminAuth.revokeRefreshTokens(sub);
    } catch {}
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE);          
  return res;
}

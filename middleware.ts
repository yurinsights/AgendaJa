import { type NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase-admin";

export async function middleware(request: NextRequest) {
  const session = request.cookies.get("session")?.value;
  const authToken = request.cookies.get("auth-token")?.value;
  const pathname = request.nextUrl.pathname;

  const isPublicPath =
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico" ||
    pathname === "/login" ||
    pathname === "/blocked";

  if (isPublicPath) {
    return NextResponse.next();
  }

  if (!authToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const decodedToken = await adminAuth.verifySessionCookie(session, true);
    const userId = decodedToken.uid;

    const response = await fetch(
      `${request.nextUrl.origin}/api/check-blocked?userId=${userId}`,
      {
        method: "GET",
      }
    );

    const { blocked } = await response.json();

    if (blocked) {
      return NextResponse.redirect(new URL("/blocked", request.url));
    }

    return NextResponse.next();
  } catch (error) {
    console.error("❌ Erro na autenticação:", error);

    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("session");
    return response;
  }
}

export const config = {
  matcher: ["/:path*"],
};

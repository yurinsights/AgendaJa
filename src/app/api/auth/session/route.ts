import { type NextRequest, NextResponse } from "next/server"
import { adminAuth } from "@/lib/firebase-admin"

export async function POST(request: NextRequest) {
  try {
    const { idToken } = await request.json()

    if (!idToken) {
      return NextResponse.json({ error: "Token não fornecido" }, { status: 400 })
    }

    const expiresIn = 5 * 24 * 60 * 60 * 1000 // 5 dias
    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn,
    })

    const response = NextResponse.json({ success: true }, { status: 200 })

    response.cookies.set({
      name: "session",
      value: sessionCookie,
      maxAge: expiresIn,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
    })

    return response
  } catch (error) {
    console.error("Erro ao criar sessão:", error)
    return NextResponse.json({ error: "Erro ao criar sessão" }, { status: 500 })
  }
}

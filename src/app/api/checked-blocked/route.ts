import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebaseconfig";
import { doc, getDoc } from "firebase/firestore";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json(
      { error: "ID do usuário não fornecido" },
      { status: 400 }
    );
  }

  try {
    const userRef = doc(db, "estabelecimento", userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      return NextResponse.json(
        { error: "Usuário não encontrado" },
        { status: 404 }
      );
    }

    const userData = userSnap.data();
    const blocked = userData?.blocked === true;

    return NextResponse.json({ blocked });
  } catch (error) {
    console.error("Erro ao verificar status de bloqueio:", error);
    return NextResponse.json(
      { error: "Erro ao verificar status de bloqueio" },
      { status: 500 }
    );
  }
}

"use client";

import { useRouter } from "next/navigation";
import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "@/lib/firebaseconfig";
import { useState } from "react";
import { toast } from "sonner";
import { doc, getDoc } from "firebase/firestore";

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const uuid = userCredential.user.uid;
      const idToken = await userCredential.user.getIdToken();

      const docRef = doc(db, "estabelecimento", uuid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();

        if (data.blocked === true) {
          toast.error(
            "Login recusado. Entre em contato com o suporte para mais informações."
          );
          return router.push("/blocked");
        }

        const response = await fetch("/api/auth/session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ idToken }),
        });

        if (response.ok) {
          toast.success("Login efetuado com sucesso.");
          return router.push("/");
        } else {
          throw new Error("Erro ao criar sessão");
        }
      }
    } catch (e) {
      console.error("Erro no login:", e);
      setError("Email ou senha inválidos.");
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    try {
      if (!email) {
        toast.error("Informe seu email para redefinir a senha.");
        return;
      }

      await sendPasswordResetEmail(auth, email);
      toast.success("Email de redefinição de senha enviado. Caso não apareça em sua caixa de entrada, verifique a caixa de spam.");
    } catch (error) {
      console.error("Erro ao enviar email de redefinição:", error);
      toast.error("Erro ao enviar email de redefinição.");
    }
  };

  return { login, resetPassword, loading, error };

}

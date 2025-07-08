"use client";

import { useState, useCallback } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebaseconfig";
import { useUser } from "@/context/user-context";
import { toast } from "sonner";
import { EstabelecimentoInfo } from "@/types/estabelecimento";

export function useEstabelecimentoInfo() {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateEstabelecimentoInfo = useCallback(
    async (data: Partial<EstabelecimentoInfo>) => {
      if (!user?.uid) {
        setError("Usuário não autenticado.");
        toast.error("Usuário não autenticado.");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const docRef = doc(db, "estabelecimento", user.uid);
        await updateDoc(docRef, data);
        toast.success("Informações atualizadas com sucesso!");
      } catch (err) {
        console.error("Erro ao atualizar estabelecimento:", err);
        setError("Erro ao atualizar informações.");
        toast.error("Erro ao atualizar informações.");
      } finally {
        setLoading(false);
      }
    },
    [user]
  );

  return {
    updateEstabelecimentoInfo,
    loading,
    error,
  };
}

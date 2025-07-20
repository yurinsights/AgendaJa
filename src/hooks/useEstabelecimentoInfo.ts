"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebaseconfig";
import { useUser } from "@/context/user-context";
import { toast } from "sonner";
import { EstabelecimentoInfo } from "@/types/estabelecimento";

export function useEstabelecimentoInfo() {
  const { user } = useUser();
  const [infos, setInfos] = useState<EstabelecimentoInfo["infos"] | null>(null);
  const [business, setBusiness] = useState<
    EstabelecimentoInfo["business"] | null
  >(null);
  const [socialLinks, setSocialLinks] = useState<
    EstabelecimentoInfo["socialLinks"] | null
  >(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEstabelecimentoInfo = useCallback(async () => {
    if (!user?.uid) return;
    setLoading(true);
    setError(null);

    try {
      const docRef = doc(db, "estabelecimento", user.uid, "config", "specs");
      const snap = await getDoc(docRef);

      if (snap.exists()) {
        const data = snap.data();

        setInfos(data.infos || {});
        setBusiness(data.business || {});
        setSocialLinks({
          instagram: data.socialLinks?.instagram || "",
          facebook: data.socialLinks?.facebook || "",
        });
      } else {
        setError("Documento não encontrado.");
        toast.error("Informações não encontradas.");
      }
    } catch (err) {
      console.error("Erro ao buscar informações:", err);
      setError("Erro ao buscar informações.");
      toast.error("Erro ao buscar informações.");
    } finally {
      setLoading(false);
    }
  }, [user]);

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
        const docRef = doc(db, "estabelecimento", user.uid, "config", "specs");

        type Primitive = string | number | boolean | null;

        const flattened: Record<string, Primitive> = {};

        for (const [k, v] of Object.entries(data)) {
          if (typeof v === "object" && v !== null) {
            for (const [subK, subV] of Object.entries(v)) {
              if (subV !== undefined) {
                flattened[`${k}.${subK}`] = subV as Primitive;
              }
            }
          } else {
            if (v !== undefined) {
              flattened[k] = v as Primitive;
            }
          }
        }

        await updateDoc(docRef, flattened);
        toast.success("Informações atualizadas com sucesso!");
        await fetchEstabelecimentoInfo();
      } catch (err) {
        console.error("Erro ao atualizar informações:", err);
        setError("Erro ao atualizar informações.");
        toast.error("Erro ao atualizar informações.");
      } finally {
        setLoading(false);
      }
    },
    [user, fetchEstabelecimentoInfo]
  );

  useEffect(() => {
    fetchEstabelecimentoInfo();
  }, [fetchEstabelecimentoInfo]);

  const memoizedReturn = useMemo(
    () => ({
      infos,
      business,
      loading,
      socialLinks,
      error,
      fetchEstabelecimentoInfo,
      updateEstabelecimentoInfo,
    }),
    [
      infos,
      business,
      loading,
      socialLinks,
      error,
      fetchEstabelecimentoInfo,
      updateEstabelecimentoInfo,
    ]
  );

  return memoizedReturn;
}

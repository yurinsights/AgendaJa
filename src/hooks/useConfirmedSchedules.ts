"use client";

import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebaseconfig";
import { useUser } from "@/context/user-context";
import type { Schedule, ScheduleInput } from "@/types/schedule";
import { toast } from "sonner";

export function useConfirmedSchedules() {
  const { user } = useUser();
  const [confirmedSchedules, setConfirmedSchedules] = useState<Schedule[]>([]);
  const [confirmedCount, setConfirmedCount] = useState(0);
  const [totalPreco, setTotalPreco] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.uid) {
      setConfirmedSchedules([]);
      setConfirmedCount(0);
      setTotalPreco(0);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const schedulesCollectionRef = collection(
      db,
      "estabelecimento",
      user.uid,
      "agendamentos"
    );

    const q = query(schedulesCollectionRef, where("status", "==", "confirmado"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetched: Schedule[] = [];
        let precoSum = 0;

        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as ScheduleInput;
          fetched.push({ id: docSnap.id, ...data });

          // acumula o preco (se existir)
          if (typeof data.preco === "number") {
            precoSum += data.preco;
          }
        });

        setConfirmedSchedules(fetched);
        setConfirmedCount(snapshot.size);
        setTotalPreco(precoSum);
        setLoading(false);
      },
      (err) => {
        console.error("Erro ao buscar agendamentos confirmados:", err);
        setError("Erro ao buscar agendamentos confirmados.");
        toast.error("Erro ao buscar agendamentos confirmados.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  return {
    confirmedSchedules,
    confirmedCount,
    totalPreco, 
    loading,
    error,
  };
}

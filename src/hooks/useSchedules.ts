"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import {
  collection,
  onSnapshot,
  query,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebaseconfig";
import { useUser } from "@/context/user-context";
import type { Schedule, ScheduleInput } from "@/types/schedule";
import { toast } from "sonner";

const planLimits = {
  starter: 200,
  pro: 500,
  premium: 2000,
};

export function useSchedules() {
  const { user, userData } = useUser();
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [scheduleCount, setScheduleCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const [isAdding, setIsAdding] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!user?.uid) {
      setSchedules([]);
      setScheduleCount(0);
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
    const q = query(schedulesCollectionRef);

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetchedSchedules: Schedule[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as ScheduleInput;
          fetchedSchedules.push({ id: docSnap.id, ...data });
        });
        setSchedules(fetchedSchedules);
        setScheduleCount(snapshot.size);
        setLoading(false);
      },
      (err) => {
        console.error("Falha ao buscar agendamentos:", err);
        setError("Erro ao carregar agendamentos. Por favor, tente novamente.");
        toast.error(
          "Erro ao carregar agendamentos. Por favor, tente novamente."
        );
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const addSchedule = useCallback(
    async (schedule: ScheduleInput) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para adicionar agendamento.");
        toast.error("Usuário não autenticado para adicionar agendamento.");
        return;
      }

      const limit = planLimits[userData?.plano || "starter"] || 200;

      if (scheduleCount >= limit) {
        setError(
          `Limite de ${limit} agendamentos atingido para o plano ${userData?.plano}.`
        );
        toast.error(
          `Você atingiu o limite de ${limit} agendamentos para o seu plano.`
        );
        return;
      }

      setIsAdding(true);
      setError(null);

      try {
        const precoNumber = Number(schedule.preco);
        const duracaoNumber = Number(schedule.duracao);
        const createdAt = serverTimestamp();

        const newSchedule = {
          ...schedule,
          preco: precoNumber,
          duracao: duracaoNumber,
          created_at: createdAt,
          estabelecimento_id: user.uid,
          status: schedule.status || "pendente",
        };

        const estRef = doc(
          collection(db, "estabelecimento", user.uid, "agendamentos")
        );
        const newId = estRef.id;

        await setDoc(estRef, newSchedule);

        if (schedule.cliente_id) {
          const cliRef = doc(
            db,
            "cliente",
            schedule.cliente_id,
            "agendamentos",
            newId
          );
          await setDoc(cliRef, newSchedule);
        } else {
          console.warn(
            "Agendamento não contém cliente_id. Não foi salvo em cliente/"
          );
        }

        toast.success("Agendamento adicionado com sucesso!");
      } catch (err) {
        console.error("Erro ao adicionar agendamento:", err);
        setError("Erro ao adicionar agendamento. Por favor, tente novamente.");
        toast.error(
          "Erro ao adicionar agendamento. Por favor, tente novamente."
        );
        throw err;
      } finally {
        setIsAdding(false);
      }
    },
    [user, userData?.plano, scheduleCount]
  );

  const updateSchedule = useCallback(
    async (
      id: string,
      data: Partial<ScheduleInput> & { cliente_id?: string }
    ) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para atualizar agendamento.");
        toast.error("Usuário não autenticado para atualizar agendamento.");
        return;
      }
      setIsUpdating(true);
      setError(null);
      try {
        const dataToUpdate = {
          ...data,
          preco: data.preco !== undefined ? Number(data.preco) : undefined,
          duracao:
            data.duracao !== undefined ? Number(data.duracao) : undefined,
        };

        const estDocRef = doc(
          db,
          "estabelecimento",
          user.uid,
          "agendamentos",
          id
        );
        await updateDoc(estDocRef, dataToUpdate);

        if (data.cliente_id) {
          const cliDocRef = doc(
            db,
            "cliente",
            data.cliente_id,
            "agendamentos",
            id
          );
          await updateDoc(cliDocRef, dataToUpdate);
        } else {
          console.warn(
            "cliente_id não informado no update. Não foi atualizado no cliente."
          );
        }

        toast.success("Agendamento atualizado com sucesso!");
      } catch (err) {
        console.error("Erro ao atualizar agendamento:", err);
        setError("Erro ao atualizar agendamento. Por favor, tente novamente.");
        toast.error(
          "Erro ao atualizar agendamento. Por favor, tente novamente."
        );
        throw err;
      } finally {
        setIsUpdating(false);
      }
    },
    [user]
  );

  const deleteSchedule = useCallback(
    async (id: string, cliente_id?: string) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para deletar agendamento.");
        toast.error("Usuário não autenticado para deletar agendamento.");
        return;
      }
      setIsDeleting(true);
      setError(null);
      try {
        const estDocRef = doc(
          db,
          "estabelecimento",
          user.uid,
          "agendamentos",
          id
        );
        await deleteDoc(estDocRef);

        if (cliente_id) {
          const cliDocRef = doc(db, "cliente", cliente_id, "agendamentos", id);
          await deleteDoc(cliDocRef);
        } else {
          console.warn(
            "cliente_id não informado no delete. Não foi deletado no cliente."
          );
        }

        toast.success("Agendamento deletado com sucesso!");
      } catch (err) {
        console.error("Erro ao deletar agendamento:", err);
        setError("Erro ao deletar agendamento. Por favor, tente novamente.");
        toast.error("Erro ao deletar agendamento. Por favor, tente novamente.");
        throw err;
      } finally {
        setIsDeleting(false);
      }
    },
    [user]
  );

  const servicoCountMap = useMemo(() => {
    return schedules
      .filter((s) => s.status === "confirmado")
      .reduce((acc, s) => {
        acc[s.servico_id] = (acc[s.servico_id] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
  }, [schedules]);

  const memoizedReturn = useMemo(
    () => ({
      schedules,
      scheduleCount,
      loading,
      error,
      isAdding,
      isUpdating,
      isDeleting,
      addSchedule,
      updateSchedule,
      deleteSchedule,
      servicoCountMap,
    }),
    [
      schedules,
      scheduleCount,
      loading,
      error,
      isAdding,
      isUpdating,
      isDeleting,
      addSchedule,
      updateSchedule,
      deleteSchedule,
      servicoCountMap,
    ]
  );

  return memoizedReturn;
}

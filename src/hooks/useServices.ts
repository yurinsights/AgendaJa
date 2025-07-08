"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import {
  collection,
  onSnapshot,
  query,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebaseconfig";
import { useUser } from "@/context/user-context";
import type { Service, ServiceInput } from "@/types/service";

import { toast } from "sonner";

export function useServices() {
  const { user } = useUser();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [serviceCount, setServiceCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const [isAdding, setIsAdding] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!user?.uid) {
      setServices([]);
      setServiceCount(0);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const servicesCollectionRef = collection(
      db,
      "estabelecimento",
      user.uid,
      "servicos"
    );
    const q = query(servicesCollectionRef);

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetchedServices: Service[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as ServiceInput;
          fetchedServices.push({ id: docSnap.id, ...data });
        });
        setServices(fetchedServices);
        setServiceCount(snapshot.size);
        setLoading(false);
      },
      (err) => {
        console.error("Erro ao buscar serviços:", err);
        setError("Erro ao buscar serviços. Por favor, tente novamente.");
        toast.error("Erro ao buscar serviços. Por favor, tente novamente.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const addService = useCallback(
    async (service: ServiceInput) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para adicionar serviço.");
        toast.error("Usuário não autenticado para adicionar serviço.");
        return;
      }
      setIsAdding(true);
      setError(null);
      try {
        const servicesCollectionRef = collection(
          db,
          "estabelecimento",
          user.uid,
          "servicos"
        );

        const precoNumber = Number(service.preco);
        const duracaoNumber = Number(service.duracao);
        await addDoc(servicesCollectionRef, {
          ...service,
          preco: precoNumber,
          duracao: duracaoNumber,
          createdAt: serverTimestamp(),
        });
        toast.success("Serviço adicionado com sucesso!");
      } catch (err) {
        console.error("Erro ao adicionar serviço:", err);
        setError("Erro ao adicionar serviço. Por favor, tente novamente.");
        toast.error("Erro ao adicionar serviço. Por favor, tente novamente.");
        throw err;
      } finally {
        setIsAdding(false);
      }
    },
    [user]
  );

  const updateService = useCallback(
    async (id: string, data: Partial<ServiceInput>) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para atualizar serviço.");
        toast.error("Usuário não autenticado para atualizar serviço.");
        return;
      }
      setIsUpdating(true);
      setError(null);
      try {
        const docRef = doc(db, "estabelecimento", user.uid, "servicos", id);

        const dataToUpdate = {
          ...data,
          preco: data.preco !== undefined ? Number(data.preco) : undefined,
          duracao:
            data.duracao !== undefined ? Number(data.duracao) : undefined,
        };
        await updateDoc(docRef, dataToUpdate);
        toast.success("Serviço atualizado com sucesso!");
      } catch (err) {
        console.error("Erro ao atualizar serviço:", err);
        setError("Erro ao atualizar serviço. Por favor, tente novamente.");
        toast.error("Erro ao atualizar serviço. Por favor, tente novamente.");
        throw err;
      } finally {
        setIsUpdating(false);
      }
    },
    [user]
  );

  const deleteService = useCallback(
    async (id: string) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para excluir serviço.");
        toast.error("Usuário não autenticado para excluir serviço.");
        return;
      }
      setIsDeleting(true);
      setError(null);
      try {
        const docRef = doc(db, "estabelecimento", user.uid, "servicos", id);
        await deleteDoc(docRef);
        toast.success("Serviço excluído com sucesso!");
      } catch (err) {
        console.error("Erro ao excluir serviço:", err);
        setError("Erro ao excluir serviço. Por favor, tente novamente.");
        toast.error("Erro ao excluir serviço. Por favor, tente novamente.");
        throw err;
      } finally {
        setIsDeleting(false);
      }
    },
    [user]
  );

  return useMemo(
    () => ({
      services,
      serviceCount,
      loading,
      error,
      isAdding,
      isUpdating,
      isDeleting,
      addService,
      updateService,
      deleteService,
    }),
    [
      services,
      serviceCount,
      loading,
      error,
      isAdding,
      isUpdating,
      isDeleting,
      addService,
      updateService,
      deleteService,
    ]
  );
}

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
  where,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebaseconfig";
import { useUser } from "@/context/user-context";
import type { Customer, CustomerInput } from "@/types/customer";

import { toast } from "sonner";

export function useCustomers() {
  const { user, userData } = useUser();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [customerCount, setCustomerCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const [isAdding, setIsAdding] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!user?.uid) {
      setCustomers([]);
      setCustomerCount(0);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const customersCollectionRef = collection(
      db,
      "estabelecimento",
      user.uid,
      "clientes"
    );
    const q = query(customersCollectionRef);

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetchedCustomers: Customer[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as CustomerInput;
          fetchedCustomers.push({ id: docSnap.id, ...data });
        });
        setCustomers(fetchedCustomers);
        setCustomerCount(snapshot.size);
        setLoading(false);
      },
      (err) => {
        console.error("Erro ao buscar clientes:", err);
        setError("Erro ao buscar clientes. Por favor, tente novamente.");
        toast.error("Erro ao buscar clientes. Por favor, tente novamente.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const planLimits = {
    starter: 200,
    pro: 500,
    premium: 2000,
  };

  const adicionarCustomer = useCallback(
    async (customer: CustomerInput) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para adicionar cliente.");
        toast.error("Usuário não autenticado para adicionar cliente.");
        return;
      }

      const limit = planLimits[userData?.plano || "starter"] || 200;

      if (customerCount >= limit) {
        setError(
          `Limite de ${limit} clientes atingido para o plano ${userData?.plano}.`
        );
        toast.error(
          `Você atingiu o limite de ${limit} clientes para o seu plano.`
        );
        return;
      }

      setIsAdding(true);
      setError(null);

      try {
        const globalQuery = query(
          collection(db, "cliente"), 
          where("email", "==", customer.email)
        );
        const globalSnapshot = await getDocs(globalQuery);

        let clienteId: string;

        if (!globalSnapshot.empty) {
          clienteId = globalSnapshot.docs[0].id;
        } else {
          const globalDoc = await addDoc(collection(db, "cliente"), {
            ...customer,
            createdAt: serverTimestamp(),
          });
          clienteId = globalDoc.id;
        }

        const estabelecimentoRef = doc(
          db,
          "estabelecimento",
          user.uid,
          "clientes",
          clienteId
        );
        await setDoc(estabelecimentoRef, {
          ...customer,
          clienteGlobalId: clienteId,
          createdAt: serverTimestamp(),
        });

        toast.success("Cliente adicionado com sucesso!");
      } catch (err) {
        console.error("Erro ao adicionar cliente:", err);
        setError("Erro ao adicionar cliente. Por favor, tente novamente.");
        toast.error("Erro ao adicionar cliente. Por favor, tente novamente.");
        throw err;
      } finally {
        setIsAdding(false);
      }
    },
    [user, customerCount, userData?.plano]
  );

  const atualizarCustomer = useCallback(
    async (id: string, dados: Partial<CustomerInput>) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para atualizar cliente.");
        toast.error("Usuário não autenticado para atualizar cliente.");
        return;
      }
      setIsUpdating(true);
      setError(null);
      try {
        const docRef = doc(db, "estabelecimento", user.uid, "clientes", id);
        await updateDoc(docRef, dados);

        const globalRef = doc(db, "clientes", id);
        await updateDoc(globalRef, dados);

        toast.success("Cliente atualizado com sucesso!");
      } catch (err) {
        console.error("Erro ao atualizar cliente:", err);
        setError("Erro ao atualizar cliente. Por favor, tente novamente.");
        toast.error("Erro ao atualizar cliente. Por favor, tente novamente.");
        throw err;
      } finally {
        setIsUpdating(false);
      }
    },
    [user]
  );

  const excluirCustomer = useCallback(
    async (id: string) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para excluir cliente.");
        toast.error("Usuário não autenticado para excluir cliente.");
        return;
      }
      setIsDeleting(true);
      setError(null);
      try {
        const docRef = doc(db, "estabelecimento", user.uid, "clientes", id);
        await deleteDoc(docRef);

        toast.success("Cliente excluído do estabelecimento!");
      } catch (err) {
        console.error("Erro ao excluir cliente:", err);
        setError("Erro ao excluir cliente. Por favor, tente novamente.");
        toast.error("Erro ao excluir cliente. Por favor, tente novamente.");
        throw err;
      } finally {
        setIsDeleting(false);
      }
    },
    [user]
  );

  const memoizedReturn = useMemo(
    () => ({
      customers,
      customerCount,
      loading,
      error,
      isAdding,
      isUpdating,
      isDeleting,
      adicionarCustomer,
      atualizarCustomer,
      excluirCustomer,
    }),
    [
      customers,
      customerCount,
      loading,
      error,
      isAdding,
      isUpdating,
      isDeleting,
      adicionarCustomer,
      atualizarCustomer,
      excluirCustomer,
    ]
  );

  return memoizedReturn;
}

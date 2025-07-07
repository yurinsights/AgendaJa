"use client";

import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  query,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebaseconfig";
import { useUser } from "@/context/user-context";
import { Customer, CustomerInput } from "@/types/customer";

export function useCustomers() {
  const { user } = useUser();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "estabelecimento", user.uid, "clientes"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const lista: Customer[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as CustomerInput;
          lista.push({ id: docSnap.id, ...data });
        });
        setCustomers(lista);
        setLoading(false);
      },
      (err) => {
        console.error("Erro ao buscar clientes:", err);
        setError("Erro ao buscar clientes");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

   const adicionarCustomer = async (customer: CustomerInput) => {
    if (!user) return;

    const clientesRef = collection(db, "estabelecimento", user.uid, "clientes");
    const snapshot = await getDocs(clientesRef);

    let maxId = 0;

    snapshot.forEach((docSnap) => {
      const docId = parseInt(docSnap.id, 10);
      if (!isNaN(docId) && docId > maxId) {
        maxId = docId;
      }
    });

    const novoId = (maxId + 1).toString();

    await setDoc(doc(clientesRef, novoId), customer);
  };

  const atualizarCustomer = async (id: string, dados: Partial<CustomerInput>) => {
    if (!user) return;
    const docRef = doc(db, "estabelecimento", user.uid, "clientes", id);
    await updateDoc(docRef, dados);
  };

  const excluirCustomer = async (id: string) => {
    if (!user) return;
    const docRef = doc(db, "estabelecimento", user.uid, "clientes", id);
    await deleteDoc(docRef);
  };

  return {
    customers,
    loading,
    error,
    adicionarCustomer,
    atualizarCustomer,
    excluirCustomer,
  };
}

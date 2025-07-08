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
import type { Category, CategoryInput } from "@/types/category";

import { toast } from "sonner";

export function useCategories() {
  const { user } = useUser();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryCount, setCategoryCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const [isAdding, setIsAdding] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!user?.uid) {
      setCategories([]);
      setCategoryCount(0);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const categoriesCollectionRef = collection(
      db,
      "estabelecimento",
      user.uid,
      "categorias"
    );
    const q = query(categoriesCollectionRef);

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetchedCategories: Category[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as CategoryInput;
          fetchedCategories.push({ id: docSnap.id, ...data });
        });
        setCategories(fetchedCategories);
        setCategoryCount(snapshot.size);
        setLoading(false);
      },
      (err) => {
        console.error("Erro ao buscar categorias:", err);
        setError("Erro ao buscar categorias. Por favor, tente novamente.");
        toast.error("Erro ao buscar categorias. Por favor, tente novamente.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const addCategory = useCallback(
    async (category: CategoryInput) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para adicionar categoria.");
        toast.error("Usuário não autenticado para adicionar categoria.");
        return;
      }
      setIsAdding(true);
      setError(null);
      try {
        const categoriesCollectionRef = collection(
          db,
          "estabelecimento",
          user.uid,
          "categorias"
        );
        await addDoc(categoriesCollectionRef, {
          ...category,
          createdAt: serverTimestamp(),
        });
        toast.success("Categoria adicionada com sucesso!");
      } catch (err) {
        console.error("Erro ao adicionar categoria:", err);
        setError("Erro ao adicionar categoria. Por favor, tente novamente.");
        toast.error("Erro ao adicionar categoria. Por favor, tente novamente.");
        throw err;
      } finally {
        setIsAdding(false);
      }
    },
    [user]
  );

  const updateCategory = useCallback(
    async (id: string, dados: Partial<CategoryInput>) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para atualizar categoria.");
        toast.error("Usuário não autenticado para atualizar categoria.");
        return;
      }
      setIsUpdating(true);
      setError(null);
      try {
        const docRef = doc(db, "estabelecimento", user.uid, "categorias", id);
        await updateDoc(docRef, dados);
        toast.success("Categoria atualizada com sucesso!");
      } catch (err) {
        console.error("Erro ao atualizar categoria:", err);
        setError("Erro ao atualizar categoria. Por favor, tente novamente.");
        toast.error("Erro ao atualizar categoria. Por favor, tente novamente.");
        throw err;
      } finally {
        setIsUpdating(false);
      }
    },
    [user]
  );

  const deleteCategory = useCallback(
    async (id: string) => {
      if (!user?.uid) {
        setError("Usuário não autenticado para excluir categoria.");
        toast.error("Usuário não autenticado para excluir categoria.");
        return;
      }
      setIsDeleting(true);
      setError(null);
      try {
        const docRef = doc(db, "estabelecimento", user.uid, "categorias", id);
        await deleteDoc(docRef);
        toast.success("Categoria excluída com sucesso!");
      } catch (err) {
        console.error("Erro ao excluir categoria:", err);
        setError("Erro ao excluir categoria. Por favor, tente novamente.");
        toast.error("Erro ao excluir categoria. Por favor, tente novamente.");
        throw err;
      } finally {
        setIsDeleting(false);
      }
    },
    [user]
  );

  const memoizedReturn = useMemo(
    () => ({
      categories,
      categoryCount,
      loading,
      error,
      isAdding,
      isUpdating,
      isDeleting,
      addCategory,
      updateCategory,
      deleteCategory,
    }),
    [
      categories,
      categoryCount,
      loading,
      error,
      isAdding,
      isUpdating,
      isDeleting,
      addCategory,
      updateCategory,
      deleteCategory,
    ]
  );

  return memoizedReturn;
}

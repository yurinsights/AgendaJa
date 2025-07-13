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
import type { Employee, EmployeeInput } from "@/types/employee";
import { toast } from "sonner";

export function useEmployees() {
  const { user, userData } = useUser();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  // contar total de funcionários
  const [employeeCount, setEmployeeCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const [isAdding, setIsAdding] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const planLimits = {
    starter: 6,
    pro: 20,
    premium: 100,
  };

  useEffect(() => {
    if (!user?.uid) {
      setEmployees([]);
      setEmployeeCount(0);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const employeesCollectionRef = collection(
      db,
      "estabelecimento",
      user.uid,
      "funcionarios"
    );
    const q = query(employeesCollectionRef);

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetchedEmployees: Employee[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as EmployeeInput;
          fetchedEmployees.push({ id: docSnap.id, ...data });
        });
        setEmployees(fetchedEmployees);
        setEmployeeCount(snapshot.size);
        setLoading(false);
      },
      (err) => {
        console.error("Failed to fetch employees:", err);
        setError("Error fetching employees. Please try again.");
        toast.error("Error fetching employees. Please try again.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const addEmployee = useCallback(
    async (employee: EmployeeInput) => {
      if (!user?.uid) {
        setError("User not authenticated to add employee.");
        toast.error("User not authenticated to add employee.");
        return;
      }

      

      const limit = planLimits[userData?.plano || "starter"] || 6;

      if (employeeCount >= limit) {
        setError(
          `Limite de ${limit} funcionários atingido para o plano ${userData?.plano}.`
        );
        toast.error(
          `Você atingiu o limite de ${limit} funcionários para o seu plano.`
        );
        return;
      }

      setIsAdding(true);
      setError(null);

      try {
        const employeesCollectionRef = collection(
          db,
          "estabelecimento",
          user.uid,
          "funcionarios"
        );

        await addDoc(employeesCollectionRef, {
          ...employee,
          createdAt: serverTimestamp(),
        });

        toast.success("Funcionário adicionado com sucesso!");
      } catch (err) {
        console.error("Erro ao adicionar funcionário:", err);
        setError("Erro ao adicionar funcionário. Tente novamente.");
        toast.error("Erro ao adicionar funcionário. Tente novamente.");
        throw err;
      } finally {
        setIsAdding(false);
      }
    },
    [user, employeeCount]
  );

  const updateEmployee = useCallback(
    async (id: string, data: Partial<EmployeeInput>) => {
      if (!user?.uid) {
        setError("User not authenticated to update employee.");
        toast.error("User not authenticated to update employee.");
        return;
      }
      setIsUpdating(true);
      setError(null);
      try {
        const docRef = doc(db, "estabelecimento", user.uid, "funcionarios", id);
        await updateDoc(docRef, data);
        toast.success("Employee updated successfully!");
      } catch (err) {
        console.error("Error updating employee:", err);
        setError("Error updating employee. Please try again.");
        toast.error("Error updating employee. Please try again.");
        throw err;
      } finally {
        setIsUpdating(false);
      }
    },
    [user]
  );

  const deleteEmployee = useCallback(
    async (id: string) => {
      if (!user?.uid) {
        setError("User not authenticated to delete employee.");
        toast.error("User not authenticated to delete employee.");
        return;
      }
      setIsDeleting(true);
      setError(null);
      try {
        const docRef = doc(db, "estabelecimento", user.uid, "funcionarios", id);
        await deleteDoc(docRef);
        toast.success("Employee deleted successfully!");
      } catch (err) {
        console.error("Error deleting employee:", err);
        setError("Error deleting employee. Please try again.");
        toast.error("Error deleting employee. Please try again.");
        throw err;
      } finally {
        setIsDeleting(false);
      }
    },
    [user]
  );

  const memoizedReturn = useMemo(
    () => ({
      employees,
      employeeCount,
      loading,
      error,
      isAdding,
      isUpdating,
      isDeleting,
      addEmployee,
      updateEmployee,
      deleteEmployee,
    }),
    [
      employees,
      employeeCount,
      loading,
      error,
      isAdding,
      isUpdating,
      isDeleting,
      addEmployee,
      updateEmployee,
      deleteEmployee,
    ]
  );

  return memoizedReturn;
}

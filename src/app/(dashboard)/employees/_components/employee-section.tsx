"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/user-context";

import { EmployeeDisplay } from "@/components/data-display/employee-display";
import { HeadingText } from "@/components/ui/text";
import { OpenModal } from "./actions/open-modal";
import { Employee } from "@/types/employee";
import { Button } from "@/components/ui/button";
import { useEmployees } from "@/hooks/useEmployees";
import {
  DialogContent,
  DialogHeader,
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export function EmployeeSection() {
  const { user, loading } = useUser();
  const router = useRouter();

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const { employees, deleteEmployee } = useEmployees();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return null;
  }

  const handleEdit = (employee: Employee) => {
    setSelectedEmployee(employee);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedEmployee(null);
  };

  const handleDeleteFromDisplay = (employeeId: string): Promise<void> => {
    return new Promise((resolve) => {
      const employee = employees.find((e) => e.id === employeeId);
      if (!employee) return resolve();

      setSelectedEmployee(employee);
      setDeleteModalOpen(true);
      resolve();
    });
  };

  const handleDelete = async (employeeId: string) => {
    try {
      await deleteEmployee(employeeId);
      setDeleteModalOpen(false);
    } catch (err) {
      console.error("Erro ao excluir:", err);
    }
  };

  return (
    <>
      <div className="flex flex-wrap flex-row justify-between">
        <HeadingText>Funcionários</HeadingText>
        <Button
          onClick={() => {
            setSelectedEmployee(null);
            setModalOpen(true);
          }}
        >
          Novo Funcionário
        </Button>
      </div>

      <EmployeeDisplay
        paginated={true}
        itemsPerPage={20}
        onEdit={handleEdit}
        onDelete={handleDeleteFromDisplay}
      />

      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Excluir Funcionário</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            Tem certeza que deseja excluir esse funcionário? Esta ação é
            irreversível.
          </DialogDescription>
          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setDeleteModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button onClick={() => handleDelete(selectedEmployee!.id!)}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <OpenModal
        employee={selectedEmployee}
        open={modalOpen}
        onOpenChange={handleCloseModal}
      />
    </>
  );
}

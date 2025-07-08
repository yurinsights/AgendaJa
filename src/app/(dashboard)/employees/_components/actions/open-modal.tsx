"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useEmployees } from "@/hooks/useEmployees";
import { EmployeeInput, Employee } from "@/types/employee";
import { Form } from "@/app/(dashboard)/employees/_components/actions/form";
import { Button } from "@/components/ui/button";
import { useForm, FormProvider } from "react-hook-form";
import { useEffect } from "react";

interface OpenModalProps {
  employee?: Employee | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OpenModal({ employee, open, onOpenChange }: OpenModalProps) {
  const { addEmployee, updateEmployee, isAdding, isUpdating } = useEmployees();

  const methods = useForm<EmployeeInput>({
    defaultValues: employee ?? {
      nome: "",
      telefone: "",
      email: "",
      cpf: "",
      endereco: "",
    },
  });

  useEffect(() => {
    if (employee) {
      methods.reset(employee);
    } else {
      methods.reset({
        nome: "",
        telefone: "",
        email: "",
        cpf: "",
        endereco: "",
      });
    }
  }, [employee, methods]);

  const { handleSubmit, reset } = methods;

  const onSubmit = async (data: EmployeeInput) => {
    try {
      if (employee) {
        await updateEmployee(employee.id, data);
      } else {
        await addEmployee(data);
      }
      onOpenChange(false);
      reset();
    } catch (err) {
      console.error("Erro ao salvar funcionário:", err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{employee ? "Editar" : "Novo"} Funcionário</DialogTitle>
          <DialogDescription>
            Preencha o formulário abaixo para{" "}
            {employee ? "editar" : "cadastrar"} um funcionário.
          </DialogDescription>
        </DialogHeader>

        <FormProvider {...methods}>
          <Form loading={isAdding || isUpdating} />
        </FormProvider>

        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit(onSubmit)}
            disabled={isAdding || isUpdating}
          >
            {isAdding || isUpdating
              ? "Salvando Informações..."
              : employee
              ? "Salvar Alterações"
              : "Cadastrar Funcionário"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

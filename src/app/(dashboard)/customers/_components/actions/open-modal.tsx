"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCustomers } from "@/hooks/useCustomers";
import { CustomerInput, Customer } from "@/types/customer";
import { Form } from "@/app/(dashboard)/customers/_components/actions/form";
import { Button } from "@/components/ui/button";
import { useForm, FormProvider } from "react-hook-form";
import { useEffect } from "react";

interface OpenModalProps {
  customer?: Customer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OpenModal({ customer, open, onOpenChange }: OpenModalProps) {
  const { adicionarCustomer, atualizarCustomer, isAdding, isUpdating } =
    useCustomers();

  const methods = useForm<CustomerInput>({
    defaultValues: customer ?? {
      nome: "",
      telefone: "",
      email: "",
    },
  });

  useEffect(() => {
    if (customer) {
      methods.reset(customer);
    } else {
      methods.reset({
        nome: "",
        telefone: "",
        email: "",
      });
    }
  }, [customer, methods]);

  const { handleSubmit, reset } = methods;

  const onSubmit = async (data: CustomerInput) => {
    try {
      if (customer) {
        await atualizarCustomer(customer.id, data);
      } else {
        await adicionarCustomer(data);
      }
      onOpenChange(false);
      reset();
    } catch (err) {
      console.error("Erro ao salvar:", err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{customer ? "Editar" : "Novo"} Cliente</DialogTitle>
          <DialogDescription>
            Preencha o formulário abaixo para{" "}
            {customer ? "editar" : "cadastrar"} um cliente.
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
              : customer
              ? "Salvar Alterações"
              : "Cadastrar Cliente"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

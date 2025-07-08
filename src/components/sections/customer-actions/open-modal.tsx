"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import { useCustomers } from "@/hooks/useCustomers";
import { CustomerInput, Customer } from "@/types/customer";
import { Form as CustomerForm } from "@/components/sections/customer-actions/form";

interface OpenModalProps {
  customer?: Customer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OpenModal({
  customer,
  open,
  onOpenChange,
}: OpenModalProps) {
  const {
    adicionarCustomer,
    atualizarCustomer,
    isAdding,
    isUpdating,
  } = useCustomers();

  const handleSubmit = async (data: CustomerInput) => {
    try {
      if (customer) {
        await atualizarCustomer(customer.id, data);
      } else {
        await adicionarCustomer(data);
      }
      onOpenChange(false); // Fecha modal após salvar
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
            Preencha o formulário abaixo para {customer ? "editar" : "cadastrar"} um cliente.
          </DialogDescription>
        </DialogHeader>

        <CustomerForm
          initialData={customer ?? undefined}
          onSubmit={handleSubmit}
          loading={isAdding || isUpdating}
        />
      </DialogContent>
    </Dialog>
  );
}

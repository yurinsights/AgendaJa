"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useServices } from "@/hooks/useServices";
import { ServiceInput, Service } from "@/types/service";
import { Form } from "@/app/(dashboard)/services/_components/actions/form";
import { Button } from "@/components/ui/button";
import { useForm, FormProvider } from "react-hook-form";
import { useEffect } from "react";

interface OpenModalProps {
  service?: Service | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OpenModal({ service, open, onOpenChange }: OpenModalProps) {
  const { addService, updateService, isAdding, isUpdating } = useServices();

  const methods = useForm<ServiceInput>({
    defaultValues: service ?? {
      nome: "",
      descricao: "",
      preco: 0,
      duracao: 0,
      categoriaId: "",
    },
  });

  useEffect(() => {
    if (service) {
      methods.reset(service);
    } else {
      methods.reset({
        nome: "",
        descricao: "",
        preco: 0,
        duracao: 0,
        categoriaId: "",
      });
    }
  }, [service, methods]);

  const { handleSubmit, reset } = methods;

  const onSubmit = async (data: ServiceInput) => {
    try {
      if (service) {
        await updateService(service.id, data);
      } else {
        await addService(data);
      }
      onOpenChange(false);
      reset();
    } catch (err) {
      console.error("Erro ao salvar serviço:", err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{service ? "Editar" : "Novo"} Serviço</DialogTitle>
          <DialogDescription>
            Preencha o formulário abaixo para{" "}
            {service ? "editar" : "cadastrar"} um serviço.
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
              : service
              ? "Salvar Alterações"
              : "Cadastrar Serviço"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

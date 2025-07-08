"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCategories } from "@/hooks/useCategories";
import { CategoryInput, Category } from "@/types/category";
import { Form } from "@/app/(dashboard)/categories/_components/actions/form";
import { Button } from "@/components/ui/button";
import { useForm, FormProvider } from "react-hook-form";
import { useEffect } from "react";

interface OpenModalProps {
  category?: Category | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OpenModal({ category, open, onOpenChange }: OpenModalProps) {
  const { addCategory, updateCategory, isAdding, isUpdating } = useCategories();

  const methods = useForm<CategoryInput>({
    defaultValues: category ?? {
      nome: "",
      descricao: "",
    },
  });

  useEffect(() => {
    if (category) {
      methods.reset(category);
    } else {
      methods.reset({
        nome: "",
        descricao: "",
      });
    }
  }, [category, methods]);

  const { handleSubmit, reset } = methods;

  const onSubmit = async (data: CategoryInput) => {
    try {
      if (category) {
        await updateCategory(category.id, data);
      } else {
        await addCategory(data);
      }
      onOpenChange(false);
      reset();
    } catch (err) {
      console.error("Erro ao salvar categoria:", err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{category ? "Editar" : "Nova"} Categoria</DialogTitle>
          <DialogDescription>
            Preencha o formulário abaixo para {category ? "editar" : "cadastrar"} uma categoria.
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
              : category
              ? "Salvar Alterações"
              : "Cadastrar Categoria"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

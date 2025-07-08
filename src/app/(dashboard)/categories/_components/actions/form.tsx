"use client";

import { useFormContext } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface CategoryFormProps {
  loading: boolean;
}

export function Form({ loading = false }: CategoryFormProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<{ nome: string; descricao?: string }>();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label>Nome</Label>
        <Input
          autoComplete="off"
          placeholder="ex: Cortes"
          type="text"
          {...register("nome", { required: true })}
          disabled={loading}
        />
        {errors.nome && (
          <p className="text-red-500 text-sm">Nome obrigatório</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Descrição (opcional)</Label>
        <Input
          placeholder="ex: Categoria para cortes de cabelo"
          type="text"
          {...register("descricao")}
          disabled={loading}
        />
      </div>
    </div>
  );
}

"use client";

import { Controller, useFormContext } from "react-hook-form";
import { ServiceInput } from "@/types/service";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { CategorySelect } from "@/components/common/comon-ui/category-select";

interface ServiceFormProps {
  loading: boolean;
}

export function Form({ loading = false }: ServiceFormProps) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ServiceInput>();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label>Nome</Label>
        <Input
          autoComplete="off"
          placeholder="ex: Corte Masculino"
          type="text"
          disabled={loading}
          {...register("nome", { required: true })}
        />
        {errors.nome && (
          <p className="text-red-500 text-sm">Nome obrigatório</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Descrição</Label>
        <Input
          placeholder="ex: Corte clássico com máquina e tesoura"
          type="text"
          disabled={loading}
          {...register("descricao")}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label>Preço (R$)</Label>
        <Controller
          name="preco"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              type="number"
              step="0.01"
              placeholder="ex: 49.90"
              min={0}
              disabled={loading}
            />
          )}
        />
        {errors.preco && (
          <p className="text-red-500 text-sm">Preço obrigatório</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Duração (minutos)</Label>
        <Controller
          name="duracao"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              type="number"
              placeholder="ex: 30"
              min={0}
              disabled={loading}
            />
          )}
        />
        {errors.duracao && (
          <p className="text-red-500 text-sm">Duração obrigatória</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Categoria</Label>
        <CategorySelect name="categoriaId" />
        {errors.categoriaId && (
          <p className="text-red-500 text-sm">Categoria obrigatória</p>
        )}
      </div>
    </div>
  );
}

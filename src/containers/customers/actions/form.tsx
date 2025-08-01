"use client";

import { Controller, useFormContext } from "react-hook-form";
import { CustomerInput } from "@/types/customer";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { IMaskInput } from "react-imask";

interface CustomerFormProps {
  loading: boolean;
}

export function Form({ loading = false }: CustomerFormProps) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<CustomerInput>();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label>Nome</Label>
        <Input
          autoComplete="off"
          placeholder="ex: John Doe"
          type="text"
          disabled={loading}
          {...register("nome", { required: true })}
        />
        {errors.nome && (
          <p className="text-red-500 text-sm">Nome obrigatório</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Telefone</Label>
        <Controller
          name="telefone"
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <IMaskInput
              {...field}
              mask="(00) 00000-0000"
              placeholder="ex: (99) 99999-9999"
              className="input"
              unmask={true}
              disabled={loading}
            />
          )}
        />
        {errors.telefone && (
          <p className="text-red-500 text-sm">Telefone obrigatório</p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <Label>Email</Label>
        <Input
          placeholder="ex: example@example.com"
          type="email"
          {...register("email", { required: true })}
          disabled={loading}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">Email obrigatório</p>
        )}
      </div>
    </div>
  );
}

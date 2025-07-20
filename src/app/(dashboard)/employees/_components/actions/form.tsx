"use client";

import { Controller, useFormContext } from "react-hook-form";
import { EmployeeInput } from "@/types/employee";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { IMaskInput } from "react-imask";

interface EmployeeFormProps {
  loading: boolean;
}

export function Form({ loading = false }: EmployeeFormProps) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<EmployeeInput>();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label>Nome</Label>
        <Input
          autoComplete="off"
          placeholder="ex: João Silva"
          type="text"
          {...register("nome", { required: true })}
          disabled={loading}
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
              placeholder="ex: (11) 91234-5678"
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
          placeholder="ex: exemplo@empresa.com"
          type="email"
          {...register("email", { required: true })}
          disabled={loading}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">Email obrigatório</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>CPF</Label>
        <Controller
          name="cpf"
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <IMaskInput
              {...field}
              mask="000.000.000-00"
              placeholder="ex: 123.456.789-00"
              className="input"
              unmask={true}
              disabled={loading}
            />
          )}
        />
        {errors.cpf && (
          <p className="text-red-500 text-sm">CPF obrigatório</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Endereço</Label>
        <Input
          placeholder="ex: Rua das Flores, 123"
          type="text"
          {...register("endereco", { required: true })}
          disabled={loading}
        />
        {errors.endereco && (
          <p className="text-red-500 text-sm">Endereço obrigatório</p>
        )}
      </div>
    </div>
  );
}

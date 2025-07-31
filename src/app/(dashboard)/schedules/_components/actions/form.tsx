"use client";

import { Controller, useFormContext } from "react-hook-form";
import { ScheduleInput } from "@/types/schedule";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { IMaskInput } from "react-imask";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ServiceSelect } from "@/components/common/comon-ui/service-select";
import { EmployeeSelect } from "@/components/common/comon-ui/employee-select";
import { CustomerSelect } from "@/components/common/comon-ui/user-select";

interface FormProps {
  loading: boolean;
}

export function Form({ loading = false }: FormProps) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ScheduleInput>();

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="flex flex-col gap-2">
        <Label>Cliente</Label>
        <Controller
          name="cliente_id"
          control={control}
          render={({ field }) => <CustomerSelect name={field.name} />}
        />
        {errors.cliente_id && (
          <p className="text-red-500 text-sm">Cliente obrigatório</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Funcionário</Label>
        <Controller
          name="funcionario_id"
          control={control}
          render={({ field }) => <EmployeeSelect name={field.name} />}
        />
        {errors.funcionario_id && (
          <p className="text-red-500 text-sm">Funcionário obrigatório</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Serviço</Label>
        <Controller
          name="servico_id"
          control={control}
          render={({ field }) => <ServiceSelect name={field.name} />}
        />
        {errors.servico_id && (
          <p className="text-red-500 text-sm">Serviço obrigatório</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Data</Label>
        <Controller
          name="data"
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <Input
              {...field}
              type="date"
              placeholder="dd/mm/yyyy"
              min={new Date().toISOString().split("T")[0]}
            />
          )}
        />
        {/* <div className="flex flex-col gap-2">
        <Label>Data</Label>
        <Controller
          name="data"
          control={control}
          rules={{ required: true, pattern: /^\d{2}\/\d{2}\/\d{4}$/ }}
          render={({ field }) => (
            <IMaskInput
              {...field}
              mask="00/00/0000"
              placeholder="dd/mm/yyyy"
              className="input"
              disabled={loading}
              unmask={true}
            />
          )}
        /> */}
        {errors.data && (
          <p className="text-red-500 text-sm">
            Data obrigatória no formato dd/mm/yyyy
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Horário</Label>
        <Controller
          name="horario"
          control={control}
          rules={{ required: true, pattern: /^([01]\d|2[0-3]):([0-5]\d)$/ }}
          render={({ field }) => (
            <IMaskInput
              {...field}
              mask="00:00"
              placeholder="HH:mm"
              className="input"
              disabled={loading}
              unmask={false}
            />
          )}
        />
        {errors.horario && (
          <p className="text-red-500 text-sm">
            Horário obrigatório no formato HH:mm
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Duração (minutos)</Label>
        <Input
          type="number"
          min={1}
          {...register("duracao", { required: true, min: 1 })}
          disabled={loading}
        />
        {errors.duracao && (
          <p className="text-red-500 text-sm">Duração deve ser maior que 0</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Preço (R$)</Label>
        <Input
          type="number"
          step="0.01"
          min={0}
          {...register("preco", { required: true, min: 0 })}
          disabled={loading}
        />
        {errors.preco && (
          <p className="text-red-500 text-sm">
            Preço deve ser maior ou igual a 0
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label>Status</Label>
        <Controller
          name="status"
          control={control}
          rules={{ required: true }}
          render={({ field }) => (
            <Select
              onValueChange={field.onChange}
              value={field.value}
              defaultValue="pendente"
              disabled={loading}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selecione o status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pendente">Pendente</SelectItem>
                <SelectItem value="confirmado">Confirmado</SelectItem>
                <SelectItem value="cancelado">Cancelado</SelectItem>
                <SelectItem value="nao_compareceu">Não compareceu</SelectItem>
              </SelectContent>
            </Select>
          )}
        />

        {errors.status && (
          <p className="text-red-500 text-sm">Status obrigatório</p>
        )}
      </div>
    </div>
  );
}

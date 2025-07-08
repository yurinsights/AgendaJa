"use client";

import React from "react";
import { useEmployees } from "@/hooks/useEmployees";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Controller, useFormContext } from "react-hook-form";

interface EmployeeSelectProps {
  name: string;
}

export function EmployeeSelect({ name }: EmployeeSelectProps) {
  const { employees, loading, error } = useEmployees();
  const { control } = useFormContext();

  if (loading) return <p>Carregando funcionários...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            value={field.value}
            onValueChange={field.onChange}
            defaultValue={field.value}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione o funcionário" />
            </SelectTrigger>
            <SelectContent>
              {employees.map((emp) => (
                <SelectItem key={emp.id} value={emp.id}>
                  {emp.nome}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
}

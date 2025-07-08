"use client";

import React from "react";
import { useServices } from "@/hooks/useServices";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Controller, useFormContext } from "react-hook-form";

interface ServiceSelectProps {
  name: string;
}

export function ServiceSelect({ name }: ServiceSelectProps) {
  const { services, loading, error } = useServices();
  const { control } = useFormContext();

  if (loading) return <p>Carregando serviços...</p>;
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
              <SelectValue placeholder="Selecione o serviço" />
            </SelectTrigger>
            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service.id} value={service.id}>
                  {service.nome}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
}

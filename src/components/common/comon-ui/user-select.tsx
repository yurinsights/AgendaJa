"use client";

import React from "react";
import { useCustomers } from "@/hooks/useCustomers";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Controller, useFormContext } from "react-hook-form";

interface CustomerSelectProps {
  name: string;
}

export function CustomerSelect({ name }: CustomerSelectProps) {
  const { customers, loading, error } = useCustomers();
  const { control } = useFormContext();

  if (loading) return <p>Carregando clientes...</p>;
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
              <SelectValue placeholder="Selecione o cliente" />
            </SelectTrigger>
            <SelectContent>
              {customers.map((customer) => (
                <SelectItem key={customer.id} value={customer.id}>
                  {customer.nome} ({customer.email})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
}

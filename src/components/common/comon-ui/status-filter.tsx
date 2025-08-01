import { Button } from "@/components/ui/button"; 
import React from "react";

type StatusType = 
  | null
  | "confirmado"
  | "pendente"
  | "cancelado"
  | "nao_compareceu";

interface StatusFilterButtonsProps {
  currentStatus: StatusType;
  onChange: (status: StatusType) => void;
}

const statusOptions: { label: string; value: StatusType }[] = [
  { label: "Todos", value: null },
  { label: "Confirmados", value: "confirmado" },
  { label: "Pendentes", value: "pendente" },
  { label: "Cancelados", value: "cancelado" },
  { label: "Não compareceu", value: "nao_compareceu" },
];

export function StatusFilterButtons({
  currentStatus,
  onChange,
}: StatusFilterButtonsProps) {
  return (
    <div className="mb-0 flex flex-wrap gap-2">
      {statusOptions.map(({ label, value }) => (
        <Button
          key={value ?? "null"}
          variant={currentStatus === value ? "default" : "secondary"}
          onClick={() => onChange(value)}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}

"use client";

import { Schedule } from "@/types/schedule";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2 } from "lucide-react";
import { formatDate } from "@/utils/format-date";

interface Props {
  schedule: Schedule;
  employeeName?: string;
  serviceName?: string;
  customerName?: string;
  onEdit?: (schedule: Schedule) => void;
  onDelete?: (id: string) => void;
  onCustomerClick?: (id: string) => void;
}

export function ScheduleCard({
  schedule,
  employeeName,
  serviceName,
  customerName,
  onEdit,
  onDelete,
  onCustomerClick,
}: Props) {
  const hoje = new Date().toISOString().split("T")[0];
  const agora = new Date();
  const dataHoraAgendamento = new Date(`${schedule.data}T${schedule.horario}`);

  let cardClass = "bg-card-gradient shadow-none";

  if (dataHoraAgendamento < agora) {
    cardClass += " opacity-50";
  } else if (schedule.data === hoje) {
    cardClass += " border border-green-500";
  } else {
    cardClass += " border border-orange-500";
  }

  return (
    <Card className={cardClass}>
      <CardHeader>
        <div className="flex justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle className="text-base">
              {formatDate(schedule.data)} às {schedule.horario}
            </CardTitle>
            <CardDescription>Status: {schedule.status}</CardDescription>
          </div>
          <div className="flex gap-1">
            {onEdit && (
              <Button variant="secondary" onClick={() => onEdit(schedule)}>
                <Edit2 />
              </Button>
            )}
            {onDelete && (
              <Button variant="destructive" onClick={() => onDelete(schedule.id)}>
                <Trash2 />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="text-sm space-y-1">
        <p>
          <span className="font-medium">Cliente:</span>{" "}
          <Button
            variant="link"
            className="p-0 h-auto"
            onClick={() => onCustomerClick?.(schedule.cliente_id)}
          >
            {customerName || "—"}
          </Button>
        </p>
        <p>
          <span className="font-medium">Funcionário:</span> {employeeName || "—"}
        </p>
        <p>
          <span className="font-medium">Serviço:</span> {serviceName || "—"}
        </p>
        <p>
          <span className="font-medium">Duração:</span> {schedule.duracao} min
        </p>
        <p>
          <span className="font-medium">Preço:</span> R$ {schedule.preco}
        </p>
      </CardContent>
    </Card>
  );
}

"use client";

import { useState, useMemo } from "react";
import { Schedule } from "@/types/schedule";
import { useSchedules } from "@/hooks/useSchedules";
import { useCustomers } from "@/hooks/useCustomers";
import { useEmployees } from "@/hooks/useEmployees";
import { useServices } from "@/hooks/useServices";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScheduleCard } from "./schedule-card";
import { Separator } from "@/components/ui/separator";

interface ScheduleDisplayProps {
  paginated?: boolean;
  itemsPerPage?: number;
  onEdit?: (schedule: Schedule) => void;
  onDelete?: (scheduleId: string) => void;
  schedules?: Schedule[];
  hideGroupTitles?: boolean;
}

export function ScheduleDisplay({
  onEdit,
  onDelete,
  schedules: initialSchedules,
  hideGroupTitles = false,
}: ScheduleDisplayProps) {
  const { schedules: hookSchedules, loading } = useSchedules();

  const { customers } = useCustomers();
  const { employees } = useEmployees();
  const { services } = useServices();

  const [customerDialogOpen, setCustomerDialogOpen] = useState(false);
  const [currentCustomerId, setCurrentCustomerId] = useState<string | null>(
    null
  );

  const currentCustomer = useMemo(
    () => customers.find((c) => c.id === currentCustomerId) ?? null,
    [currentCustomerId, customers]
  );

  const openCustomerDialog = (id: string) => {
    setCurrentCustomerId(id);
    setCustomerDialogOpen(true);
  };

  const schedules = initialSchedules ?? hookSchedules;
  const formatToDateStr = (date: Date) => {
    return date
      .toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })
      .split("/")
      .reverse()
      .join("-");
  };

  const hojeStr = formatToDateStr(new Date());

  const amanha = new Date();
  amanha.setDate(amanha.getDate() + 1);
  const amanhaStr = formatToDateStr(amanha);

  const sortByDateTime = (a: Schedule, b: Schedule) => {
    const dataA = new Date(`${a.data}T${a.horario}`);
    const dataB = new Date(`${b.data}T${b.horario}`);
    return dataA.getTime() - dataB.getTime();
  };

  const grouped = useMemo(() => {
    const hojeList = schedules
      .filter((s) => s.data === hojeStr)
      .sort(sortByDateTime);
    const amanhaList = schedules
      .filter((s) => s.data === amanhaStr)
      .sort(sortByDateTime);
    const futuros = schedules
      .filter((s) => s.data > amanhaStr)
      .sort(sortByDateTime);
    const passados = schedules
      .filter((s) => s.data < hojeStr)
      .sort(sortByDateTime);

    return { hojeList, amanhaList, futuros, passados };
  }, [schedules, hojeStr, amanhaStr]);

  if (loading) return <p>Carregando agendamentos…</p>;

  const renderGroup = (title: string, items: Schedule[]) =>
    items.length > 0 && (
      <div className="mb-8">
        {!hideGroupTitles && (
          <>
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <Separator className="mb-4" />
          </>
        )}
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((sch) => (
            <ScheduleCard
              key={sch.id}
              schedule={sch}
              employeeName={
                employees.find((e) => e.id === sch.funcionario_id)?.nome
              }
              serviceName={services.find((s) => s.id === sch.servico_id)?.nome}
              customerName={
                customers.find((c) => c.id === sch.cliente_id)?.nome
              }
              onEdit={onEdit}
              onDelete={onDelete}
              onCustomerClick={openCustomerDialog}
            />
          ))}
        </div>
      </div>
    );

  return (
    <>
      {renderGroup("Hoje", grouped.hojeList)}
      {renderGroup("Amanhã", grouped.amanhaList)}
      {renderGroup("Próximos", grouped.futuros)}
      {renderGroup("Passados", grouped.passados)}

      <Dialog open={customerDialogOpen} onOpenChange={setCustomerDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detalhes do Cliente</DialogTitle>
            <DialogDescription>
              Informações do cliente selecionado.
            </DialogDescription>
          </DialogHeader>
          {currentCustomer ? (
            <ul className="space-y-1">
              <li>
                <span className="font-medium">Nome:</span>{" "}
                {currentCustomer.nome}
              </li>
              <li>
                <span className="font-medium">Email:</span>{" "}
                {currentCustomer.email}
              </li>
              <li>
                <span className="font-medium">Telefone:</span>{" "}
                {currentCustomer.telefone}
              </li>
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm">
              Cliente não encontrado.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

"use client";

import { useState, useMemo } from "react";
import { Schedule } from "@/types/schedule";
import { useSchedules } from "@/hooks/useSchedules";
import { useCustomers } from "@/hooks/useCustomers";
import { useEmployees } from "@/hooks/useEmployees";
import { useServices } from "@/hooks/useServices";
import {
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScheduleCard } from "./schedule-card";
import { DataTable, Column } from "../ui/data-table";
import { Button } from "../ui/button";
import { formatCurrency } from "@/utils/formatCurrency";

interface ScheduleDisplayProps {
  paginated?: boolean;
  itemsPerPage?: number;
  onEdit?: (schedule: Schedule) => void;
  onDelete?: (scheduleId: string) => void;
  schedules?: Schedule[];
  hideGroupTitles?: boolean;
  hideActions?: boolean;
}

export function ScheduleDisplay({
  onEdit,
  onDelete,
  schedules: initialSchedules,
  paginated = false,
  itemsPerPage = 10,
  hideActions = false,
}: ScheduleDisplayProps) {
  const { schedules: hookSchedules, loading } = useSchedules();

  const { customers } = useCustomers();
  const { employees } = useEmployees();
  const { services } = useServices();

  const [customerDialogOpen, setCustomerDialogOpen] = useState(false);
  const [currentCustomerId, setCurrentCustomerId] = useState<string | null>(
    null
  );

  const [page, setPage] = useState(1);

  const currentCustomer = useMemo(
    () => customers.find((c) => c.id === currentCustomerId) ?? null,
    [currentCustomerId, customers]
  );

  const openCustomerDialog = (id: string) => {
    setCurrentCustomerId(id);
    setCustomerDialogOpen(true);
  };

  const schedules = initialSchedules ?? hookSchedules;

  const now = new Date();

  const sortByProximity = (a: Schedule, b: Schedule) => {
    const dateA = new Date(`${a.data}T${a.horario}`);
    const dateB = new Date(`${b.data}T${b.horario}`);

    const diffA = dateA.getTime() - now.getTime();
    const diffB = dateB.getTime() - now.getTime();

    if (diffA >= 0 && diffB >= 0) {
      return diffA - diffB;
    }

    if (diffA >= 0 && diffB < 0) {
      return -1;
    }
    if (diffA < 0 && diffB >= 0) {
      return 1;
    }

    return diffB - diffA;
  };

  const sortedSchedules = useMemo(() => {
    return schedules.slice().sort(sortByProximity);
  }, [schedules]);

  const paginatedSchedules = sortedSchedules;

  const statusLabel: Record<string, string> = {
    cancelado: "Cancelado",
    confirmado: "Confirmado",
    pendente: "Pendente",
    nao_compareceu: "Não compareceu",
  };

  const statusClasses: Record<string, string> = {
    cancelado: "bg-red-500",
    confirmado: "bg-green-500 text-black",
    pendente: "bg-orange-500",
    nao_compareceu: "bg-zinc-700 text-white",
  };

  const columns: Column<Schedule>[] = [
    {
      header: "Data",
      accessor: "data",
      render: (row) => {
        const date = new Date(row.data);
        const offsetMs = date.getTimezoneOffset() * 60 * 1000;
        const correctedDate = new Date(date.getTime() + offsetMs);
        return correctedDate.toLocaleDateString("pt-BR");
      },
    },
    {
      header: "Cliente",
      accessor: "cliente_id",
      render: (row) => (
        <Button
          variant="link"
          className="p-0 h-2"
          onClick={() => openCustomerDialog(row.cliente_id)}
        >
          {customers.find((c) => c.id === row.cliente_id)?.nome || "-"}
        </Button>
      ),
    },
    {
      header: "Horário",
      accessor: "horario",
    },
    {
      header: "Funcionário",
      accessor: "funcionario_id",
      render: (row) => (
        <Button
          variant="link"
          className="p-0 h-2"
          onClick={() => openCustomerDialog(row.funcionario_id)}
        >
          {employees.find((e) => e.id === row.funcionario_id)?.nome || "-"}
        </Button>
      ),
    },
    {
      header: "Serviço",
      accessor: "servico_id",
      render: (row) =>
        services.find((s) => s.id === row.servico_id)?.nome || "-",
    },
    {
      header: "Preço",
      accessor: "preco",
      render: (row) => formatCurrency(row.preco),
    },
    {
      header: "Status",
      accessor: "status",
      render: (row) => (
        <span
          className={`capitalize px-3 py-2 rounded-full ${
            statusClasses[row.status]
          } `}
        >
          {statusLabel[row.status] || row.status}
        </span>
      ),
    },
  ];

  if (loading) return <p>Carregando agendamentos…</p>;

  return (
    <>
      <div className="hidden lg:block">
        <DataTable<Schedule>
          paginated={paginated}
          itemsPerPage={itemsPerPage}
          columns={columns}
          data={paginatedSchedules}
          onEdit={hideActions ? undefined : onEdit}
          onDelete={
            hideActions ? undefined : (schedule) => onDelete?.(schedule.id)
          }
        />
      </div>

      <div className="grid gap-3 lg:hidden">
        {paginatedSchedules.map((sch) => (
          <ScheduleCard
            key={sch.id}
            schedule={sch}
            employeeName={
              employees.find((e) => e.id === sch.funcionario_id)?.nome
            }
            serviceName={services.find((s) => s.id === sch.servico_id)?.nome}
            customerName={customers.find((c) => c.id === sch.cliente_id)?.nome}
            onEdit={hideActions ? undefined : onEdit}
            onDelete={hideActions ? undefined : () => onDelete?.(sch.id)}
            onCustomerClick={openCustomerDialog}
          />
        ))}
      </div>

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

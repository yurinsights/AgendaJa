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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Column, DataTable } from "../ui/data-table";
import { Button } from "../ui/button";
import { Edit2, Trash2 } from "lucide-react";
import { formatCurrency } from "@/utils/formatCurrency";

interface ScheduleDisplayProps {
  paginated?: boolean;
  itemsPerPage?: number;
  onEdit?: (schedule: Schedule) => void;
  onDelete?: (scheduleId: string) => void;
}

export function ScheduleDisplay({
  paginated = false,
  itemsPerPage = 0,
  onEdit,
  onDelete,
}: ScheduleDisplayProps) {
  const { schedules, loading } = useSchedules();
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

  const columns = useMemo<Column<Schedule>[]>( 
    () => [
      {
        header: "ID",
        accessor: "id",
        className: "w-12 pr-5",
        render: (row) =>
          row.id.length > 5 ? row.id.slice(0, 5) + "…" : row.id,
      },
      {
        header: "Cliente",
        accessor: "cliente_id",
        render: (row) => (
          <Button
            variant="link"
            className="p-0 h-auto"
            onClick={() => openCustomerDialog(row.cliente_id)}
          >
            Ver Cliente
          </Button>
        ),
      },
      {
        header: "Funcionário",
        accessor: "funcionario_id",
        render: (row) => {
          const employee = employees.find((e) => e.id === row.funcionario_id);
          return employee?.nome || "—";
        },
      },
      {
        header: "Serviço",
        accessor: "servico_id",
        render: (row) => {
          const service = services.find((s) => s.id === row.servico_id);
          return service?.nome || "—";
        },
      },
      { header: "Data", accessor: "data" },
      { header: "Horário", accessor: "horario" },
      { header: "Duração (min)", accessor: "duracao" },
      {
        header: "Preço",
        accessor: "preco",
        render: (row) => formatCurrency(row.preco),
      },
      { header: "Status", accessor: "status", render: (row) => <span className="capitalize">{row.status}</span> },
    ],
    [employees, services]
  );

  if (loading) return <p>Carregando schedules…</p>;

  return (
    <>
      <div className="hidden md:block">
        <DataTable<Schedule>
          paginated={paginated}
          itemsPerPage={itemsPerPage}
          columns={columns}
          data={schedules}
          onEdit={(row) => onEdit && onEdit(row)}
          onDelete={(row) => onDelete && onDelete(row.id)}
        />
      </div>

      <div className="block md:hidden space-y-4">
        {schedules.map((sch) => {
          const employee = employees.find((e) => e.id === sch.funcionario_id);
          const service = services.find((s) => s.id === sch.servico_id);
          return (
            <Card className="bg-card-gradient" key={sch.id}>
              <CardHeader>
                <div className="flex justify-between">
                  <div className="flex flex-col gap-1">
                    <CardTitle className="text-base">
                      {sch.data} às {sch.horario}
                    </CardTitle>
                    <CardDescription>Status: {sch.status}</CardDescription>
                  </div>
                  <div className="flex gap-1">
                    {onEdit && (
                      <Button variant="secondary" onClick={() => onEdit(sch)}>
                        <Edit2 />
                      </Button>
                    )}
                    {onDelete && (
                      <Button
                        variant="destructive"
                        onClick={() => onDelete(sch.id)}
                      >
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
                    onClick={() => openCustomerDialog(sch.cliente_id)}
                  >
                    Ver Cliente
                  </Button>
                </p>
                <p>
                  <span className="font-medium">Funcionário:</span>{" "}
                  {employee?.nome || "—"}
                </p>
                <p>
                  <span className="font-medium">Serviço:</span>{" "}
                  {service?.nome || "—"}
                </p>
                <p>
                  <span className="font-medium">Duração:</span> {sch.duracao} min
                </p>
                <p>
                  <span className="font-medium">Preço:</span> R$ {sch.preco}
                </p>
              </CardContent>
            </Card>
          );
        })}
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

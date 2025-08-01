import { Schedule } from "@/types/schedule";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScheduleCard } from "./schedule-card";
import { DataTable, Column } from "../ui/data-table";
import { Button } from "../ui/button";
import { formatCurrency } from "@/utils/formatCurrency";

interface ScheduleDisplayProps {
  schedules: Schedule[];
  customers: any[];
  employees: any[];
  services: any[];
  onEdit?: (schedule: Schedule) => void;
  onDelete?: (scheduleId: string) => void;
  paginated?: boolean;
  itemsPerPage?: number;
  hideActions?: boolean;
  customerDialogOpen: boolean;
  setCustomerDialogOpen: (open: boolean) => void;
  currentCustomer: any;
  openCustomerDialog: (id: string) => void;
}

export function ScheduleDisplay({
  schedules,
  customers,
  employees,
  services,
  onEdit,
  onDelete,
  paginated = false,
  itemsPerPage = 10,
  hideActions = false,
  customerDialogOpen,
  setCustomerDialogOpen,
  currentCustomer,
  openCustomerDialog,
}: ScheduleDisplayProps) {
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
        <Button variant="link" className="p-0 h-2" onClick={() => openCustomerDialog(row.cliente_id)}>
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
        <Button variant="link" className="p-0 h-2" onClick={() => openCustomerDialog(row.funcionario_id)}>
          {employees.find((e) => e.id === row.funcionario_id)?.nome || "-"}
        </Button>
      ),
    },
    {
      header: "Serviço",
      accessor: "servico_id",
      render: (row) => services.find((s) => s.id === row.servico_id)?.nome || "-",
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
        <span className={`capitalize px-3 py-2 rounded-full ${statusClasses[row.status]}`}>
          {statusLabel[row.status] || row.status}
        </span>
      ),
    },
  ];

  return (
    <>
      <div className="hidden lg:block">
        <DataTable<Schedule>
          paginated={paginated}
          itemsPerPage={itemsPerPage}
          columns={columns}
          data={schedules}
          onEdit={hideActions ? undefined : onEdit}
          onDelete={hideActions ? undefined : (s) => onDelete?.(s.id)}
        />
      </div>

      <div className="grid gap-3 lg:hidden">
        {schedules.map((sch) => (
          <ScheduleCard
            key={sch.id}
            schedule={sch}
            employeeName={employees.find((e) => e.id === sch.funcionario_id)?.nome}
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
            <DialogDescription>Informações do cliente selecionado.</DialogDescription>
          </DialogHeader>
          {currentCustomer ? (
            <ul className="space-y-1">
              <li><span className="font-medium">Nome:</span> {currentCustomer.nome}</li>
              <li><span className="font-medium">Email:</span> {currentCustomer.email}</li>
              <li><span className="font-medium">Telefone:</span> {currentCustomer.telefone}</li>
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm">Cliente não encontrado.</p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

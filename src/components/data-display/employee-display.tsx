"use client";

import { Employee } from "@/types/employee";
import { useEmployees } from "@/hooks/useEmployees";
import { Column, DataTable } from "../ui/data-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "../ui/button";
import { Edit2, Trash2 } from "lucide-react";

const columns: Column<Employee>[] = [
  {
    header: "ID",
    accessor: "id",
    className: "w-10 pr-5",
    render: (row) => {
      const text = String(row.id);
      return text.length > 5 ? text.slice(0, 5) + "..." : text;
    },
  },
  { header: "Nome", accessor: "nome" },
  { header: "Email", accessor: "email" },
  { header: "Telefone", accessor: "telefone" },
  { header: "CPF", accessor: "cpf" },
  { header: "Endereço", accessor: "endereco" },
];

interface EmployeeDisplayProps {
  paginated?: boolean;
  itemsPerPage?: number;
  onEdit?: (employee: Employee) => void;
  onDelete?: (employeeId: string) => void;
}

export function EmployeeDisplay({
  paginated = false,
  itemsPerPage = 0,
  onEdit,
  onDelete,
}: EmployeeDisplayProps) {
  const { employees, loading } = useEmployees();
  const showActions = onEdit || onDelete;
  if (loading) return <p>Carregando...</p>;

  return (
    <>
      <div className="block md:hidden space-y-4">
        {employees.map((employee) => (
          <Card className="bg-card-gradient" key={employee.id}>
            <CardHeader>
              <div className="flex flex-row justify-between">
                <div className="flex flex-col gap-2">
                  <CardTitle className="text-base">{employee.nome}</CardTitle>
                  <CardDescription>{employee.email}</CardDescription>
                </div>

                <div className="flex flex-row gap-1">
                  {showActions && onEdit && (
                    <Button
                      onClick={() => onEdit(employee)}
                      variant="secondary"
                    >
                      <Edit2 />
                    </Button>
                  )}
                  {showActions && onDelete && (
                    <Button
                      onClick={() => onDelete(employee.id)}
                      variant="destructive"
                    >
                      <Trash2 />
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="text-sm">
              <p>
                <span className="font-medium">Telefone:</span>{" "}
                {employee.telefone}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="hidden md:block">
        <DataTable<Employee>
          paginated={paginated}
          itemsPerPage={itemsPerPage}
          columns={columns}
          data={employees}
          onEdit={showActions ? (row) => onEdit && onEdit(row) : undefined}
          onDelete={
            showActions ? (row) => onDelete && onDelete(row.id) : undefined
          }
        />
      </div>
    </>
  );
}

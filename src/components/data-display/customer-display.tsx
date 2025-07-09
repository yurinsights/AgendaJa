"use client";

import { Customer } from "@/types/customer";
import { useCustomers } from "@/hooks/useCustomers";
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

const columns: Column<Customer>[] = [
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
];

interface CustomerDisplayProps {
  paginated?: boolean;
  itemsPerPage?: number;
  onEdit?: (customer: Customer) => void;
  onDelete?: (customerId: string) => void;
}

export function CustomerDisplay({
  paginated = false,
  itemsPerPage = 0,
  onEdit,
  onDelete,
}: CustomerDisplayProps) {
  const { customers, loading } = useCustomers();
  const showActions = onEdit || onDelete;
  if (loading) return <p>Carregando...</p>;

  return (
    <>
      <div className="block md:hidden space-y-4">
        {customers.map((customer) => (
          <Card className="bg-card-gradient" key={customer.id}>
            <CardHeader>
              <div className="flex flex-row justify-between">
                <div className="flex flex-col gap-2">
                  <CardTitle className="text-base">{customer.nome}</CardTitle>
                  <CardDescription>{customer.email}</CardDescription>
                </div>

                <div className="flex flex-row gap-1">
                  {showActions && onEdit && (
                    <Button
                      onClick={() => onEdit(customer)}
                      variant="secondary"
                    >
                      <Edit2 />
                    </Button>
                  )}
                  {showActions && onDelete && (
                    <Button
                      onClick={() => onDelete(customer.id)}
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
                {customer.telefone}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="hidden md:block">
        <DataTable<Customer>
          paginated={paginated}
          itemsPerPage={itemsPerPage}
          columns={columns}
          data={customers}
          onEdit={showActions ? (row) => onEdit && onEdit(row) : undefined}
          onDelete={
            showActions ? (row) => onDelete && onDelete(row.id) : undefined
          }
        />
      </div>
    </>
  );
}

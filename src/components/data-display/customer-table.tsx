"use client";

import { DataTable } from "../ui/data-table";
import { Customer } from "@/types/customer";
import { useCustomers } from "@/hooks/useCustomers";

const columns: { header: string; accessor: keyof Customer }[] = [
  { header: "ID", accessor: "id" },
  { header: "Nome", accessor: "nome" },
  { header: "Email", accessor: "email" },
  { header: "Telefone", accessor: "telefone" },
] as const;

interface CustomerTableProps {
  paginated?: boolean;
  itemsPerPage?: number;
  onEdit?: (customer: Customer) => void;
  onDelete?: (customerId: string) => Promise<void>;
}

export function CustomerTable({
  paginated = false,
  itemsPerPage = 0,
  onEdit,
  onDelete,
}: CustomerTableProps) {
  const { customers, loading } = useCustomers();

  if (loading) return <p>Carregando...</p>;

  return (
    <DataTable<Customer>
      paginated={paginated}
      itemsPerPage={itemsPerPage}
      columns={columns}
      data={customers}
      onEdit={(row) => onEdit && onEdit(row)}
      onDelete={(row) => onDelete && onDelete(row.id)}
    />
  );
}

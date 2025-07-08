"use client";

import { Column, DataTable } from "../ui/data-table";
import { Customer } from "@/types/customer";
import { useCustomers } from "@/hooks/useCustomers";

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
interface CustomerTableProps {
  paginated?: boolean;
  itemsPerPage?: number;
  onEdit?: (customer: Customer) => void;
  onDelete?: (customerId: string) => void;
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

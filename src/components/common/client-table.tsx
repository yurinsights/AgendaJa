'use client'

import { DataTable } from "../ui/data-table";
import { Customer } from "@/types/customer";

const columns: { header: string; accessor: keyof Customer }[] = [
  { header: "ID", accessor: "id" },
  { header: "Nome", accessor: "name" },
  { header: "Email", accessor: "email" },
  { header: "Telefone", accessor: "phone" },
];

const data: Customer[] = [
  { id: 1, name: "João", email: "joao@email.com", phone: "119999999" },
  { id: 2, name: "Maria", email: "maria@email.com", phone: "118888888" },
];

interface ClientTableProps {
  paginated?: boolean;
  itemsPerPage?: number;
}

export function ClientTable({
  paginated = false,
  itemsPerPage = 0,
}: ClientTableProps) {
  return (
    <DataTable
      paginated={paginated}
      itemsPerPage={itemsPerPage}
      columns={columns}
      data={data}
      onEdit={(row) => console.log(row)}
      onDelete={(row) => console.log(row)}
    />
  );
}

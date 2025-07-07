"use client";
import { useState } from "react";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "./table";
import { Button } from "./button";

type Column<T> = {
  header: string;
  accessor: keyof T;
};

type DataTableProps<T> = {
  columns: Column<T>[];
  data: T[];
  paginated?: boolean;
  itemsPerPage?: number;
};

export default function DataTable<T extends { id: string | number }>({
  columns,
  data,
  paginated = false,
  itemsPerPage = 10,
}: DataTableProps<T>) {
  const [page, setPage] = useState(1);
  const paginatedData = paginated
    ? data.slice((page - 1) * itemsPerPage, page * itemsPerPage)
    : data;

  return (
    <Table>
      <TableHeader>
        {columns.map((col) => (
          <TableHeader key={String(col.accessor)}>{col.header}</TableHeader>
        ))}
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.id}>
            {columns.map((col) => (
              <TableCell key={String(col.accessor)}>
                {String(row[col.accessor])}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>

      {paginated && (
        <div className="flex justify-end items-center gap-2">
          <Button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Anterior
          </Button>
          <span className="text-sm">Página {page}</span>
          <Button
            onClick={() =>
              setPage((p) =>
                p < Math.ceil(data.length / itemsPerPage) ? p + 1 : p
              )
            }
            disabled={page >= Math.ceil(data.length / itemsPerPage)}
          >
            Próxima
          </Button>
        </div>
      )}
    </Table>
  );
}

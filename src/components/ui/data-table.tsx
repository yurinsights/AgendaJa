"use client";
import { useState } from "react";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "./table";
import { Button } from "./button";
import { Label } from "./label";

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

export function DataTable<T extends { id: string | number }>({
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
    <div>
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 ">
            {columns.map((col) => (
              <TableCell className=" py-2" key={String(col.accessor)}>
                {col.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row.id}>
              {columns.map((col) => (
                <TableCell className="rounded-bl-md py-2.5" key={String(col.accessor)}>
                  {String(row[col.accessor])}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {paginated && (
        <div className="flex justify-end items-center gap-4 mt-5 ">
          <Button
            variant="outline"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Anterior
          </Button>
          <Label>Página {page}</Label>
          <Button
            variant="outline"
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
    </div>
  );
}

"use client";
import { useState } from "react";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "./table";
import { Button } from "./button";
import { Label } from "./label";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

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
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const paginatedData = paginated
    ? data.slice((page - 1) * itemsPerPage, page * itemsPerPage)
    : data;

  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 ">
            {columns.map((col) => (
              <TableCell className="py-2 rounded-tl-md" key={String(col.accessor)}>
                {col.header}
              </TableCell>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedData.map((row) => (
            <TableRow key={row.id}>
              {columns.map((col) => (
                <TableCell
                  className="rounded-bl-md py-2.5"
                  key={String(col.accessor)}
                >
                  {String(row[col.accessor])}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {paginated && (
        <div className="flex justify-end items-center gap-3 mt-5 ">
          <div className="flex flex-row gap-1.5">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setPage(1)}
              disabled={page === 1}
              aria-label="Primeira página"
            >
              <ChevronsLeft />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              aria-label="Página anterior"
            >
              <ChevronLeft />
            </Button>
          </div>
          <Label>
            Página {page} de {totalPages}
          </Label>

          <div className="flex flex-row gap-1.5">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setPage((p) => (p < totalPages ? p + 1 : p))}
              disabled={page >= totalPages}
              aria-label="Próxima página"
            >
              <ChevronRight />
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
              aria-label="Última página"
            >
              <ChevronsRight />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

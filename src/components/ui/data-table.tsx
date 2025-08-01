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
  Edit2,
  Trash2,
} from "lucide-react";

export type Column<T> = {
  header: string;
  accessor: keyof T;
  render?: (row: T) => React.ReactNode;
  className?: string;
};

type DataTableProps<T> = {
  columns: Column<T>[];
  data: T[];
  paginated?: boolean;
  itemsPerPage?: number;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
};

export function DataTable<T extends { id: string | number }>({
  columns,
  data,
  paginated = false,
  itemsPerPage = 10,
  onEdit,
  onDelete,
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
              <TableCell
                className={`py-2 ${col.className ?? ""}`}
                key={String(col.accessor)}
              >
                {col.header}
              </TableCell>
            ))}
            {(onEdit || onDelete) && (
              <TableCell className="py-2 text-right ">Ações</TableCell>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {paginatedData.map((row) => (
            <TableRow key={row.id}>
              {columns.map((col) => (
                <TableCell
                  className={`py-3.5 ${col.className ?? ""}`}
                  key={String(col.accessor)}
                >
                  {col.render ? col.render(row) : String(row[col.accessor])}
                </TableCell>
              ))}
              {(onEdit || onDelete) && (
                <TableCell className="py-2 ml-auto w-10 flex flex-row gap-2 justify-end ">
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={() => onEdit?.(row)}
                  >
                    <Edit2 />
                  </Button>
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => onDelete?.(row)}
                  >
                    <Trash2 />
                  </Button>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {paginated && (
        <div className="flex justify-end items-center gap-3 mt-5 ">
          <div className="flex flex-row gap-1.5">
            <Button
              variant={page === 1 ? "secondary" : "default"}
              size="icon"
              onClick={() => setPage(1)}
              disabled={page === 1}
              aria-label="Primeira página"
            >
              <ChevronsLeft />
            </Button>

            <Button
              variant="secondary"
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
              variant="secondary"
              size="icon"
              onClick={() => setPage((p) => (p < totalPages ? p + 1 : p))}
              disabled={page >= totalPages}
              aria-label="Próxima página"
            >
              <ChevronRight />
            </Button>

            <Button
              variant={page === totalPages ? "secondary" : "default"}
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

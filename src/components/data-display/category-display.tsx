"use client";

import { Category } from "@/types/category";
import { useCategories } from "@/hooks/useCategories";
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

const columns: Column<Category>[] = [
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
  { header: "Descrição", accessor: "descricao" },
];

interface CategoryDisplayProps {
  paginated?: boolean;
  itemsPerPage?: number;
  onEdit?: (category: Category) => void;
  onDelete?: (categoryId: string) => void;
}

export function CategoryDisplay({
  paginated = false,
  itemsPerPage = 0,
  onEdit,
  onDelete,
}: CategoryDisplayProps) {
  const { categories, loading } = useCategories();

  if (loading) return <p>Carregando...</p>;

  return (
    <>
      <div className="block md:hidden space-y-4">
        {categories.map((category) => (
          <Card className="bg-card-gradient" key={category.id}>
            <CardHeader>
              <div className="flex flex-row justify-between">
                <div className="flex flex-col gap-2">
                  <CardTitle className="text-base">{category.nome}</CardTitle>
                  {category.descricao && (
                    <CardDescription>{category.descricao}</CardDescription>
                  )}
                </div>

                <div className="flex flex-row gap-1">
                  {onEdit && (
                    <Button
                      onClick={() => onEdit(category)}
                      variant="secondary"
                    >
                      <Edit2 />
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      onClick={() => onDelete(category.id)}
                      variant="destructive"
                    >
                      <Trash2 />
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="text-sm">
              {category.descricao && (
                <p>
                  <span className="font-medium">Descrição:</span>{" "}
                  {category.descricao}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="hidden md:block">
        <DataTable<Category>
          paginated={paginated}
          itemsPerPage={itemsPerPage}
          columns={columns}
          data={categories}
          onEdit={(row) => onEdit?.(row)}
          onDelete={(row) => onDelete?.(row.id)}
        />
      </div>
    </>
  );
}

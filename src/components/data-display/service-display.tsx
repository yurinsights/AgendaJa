import { Service } from "@/types/service";
import { useServices } from "@/hooks/useServices";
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
import { getCategoryNameById } from "@/lib/get-category";
import { useCategories } from "@/hooks/useCategories";

interface ServiceDisplayProps {
  paginated?: boolean;
  itemsPerPage?: number;
  onEdit?: (service: Service) => void;
  onDelete?: (serviceId: string) => void;
}

export function ServiceDisplay({
  paginated = false,
  itemsPerPage = 0,
  onEdit,
  onDelete,
}: ServiceDisplayProps) {
  const { services, loading } = useServices();
  const { categories, loading: loadingCategories } = useCategories();

  const columns: Column<Service>[] = [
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
    {
      header: "Preço",
      accessor: "preco",
      render: (row) =>
        row.preco?.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        }),
    },
    { header: "Duração (min)", accessor: "duracao" },
    {
      header: "Categoria",
      accessor: "categoriaId",
      render: (row) =>
        row.categoriaId ? getCategoryNameById(categories, row.categoriaId) : "",
    },
  ];

  if (loading) return <p>Carregando...</p>;

  return (
    <>
      <div className="block md:hidden space-y-4">
        {services.map((service) => (
          <Card className="bg-card-gradient" key={service.id}>
            <CardHeader>
              <div className="flex flex-row justify-between">
                <div className="flex flex-col gap-2">
                  <CardTitle className="text-base">{service.nome}</CardTitle>
                  <CardDescription>{service.descricao}</CardDescription>
                </div>

                <div className="flex flex-row gap-1">
                  {onEdit && (
                    <Button onClick={() => onEdit(service)} variant="secondary">
                      <Edit2 />
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      onClick={() => onDelete(service.id)}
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
                <span className="font-medium">Preço:</span>{" "}
                {service.preco?.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </p>
              <p>
                <span className="font-medium">Duração:</span> {service.duracao}{" "}
                min
              </p>
              <p>
                <span className="font-medium">Categoria:</span>{" "}
                {service.categoriaId &&
                  getCategoryNameById(categories, service.categoriaId)}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="hidden md:block">
        <DataTable<Service>
          paginated={paginated}
          itemsPerPage={itemsPerPage}
          columns={columns}
          data={services}
          onEdit={(row) => onEdit && onEdit(row)}
          onDelete={(row) => onDelete && onDelete(row.id)}
        />
      </div>
    </>
  );
}

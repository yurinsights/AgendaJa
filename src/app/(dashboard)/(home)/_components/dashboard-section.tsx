"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/user-context";
import { SectionCards } from "@/app/(dashboard)/(home)/_components/cards-section";
import { DescriptionText, HeadingText } from "@/components/ui/text";
import { Button, ButtonLink } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCustomers } from "@/hooks/useCustomers";
import { useEmployees } from "@/hooks/useEmployees";
import { useConfirmedSchedules } from "@/hooks/useConfirmedSchedules";
import { EmployeeDisplay } from "@/components/data-display/employee-display";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { formatCurrency } from "@/utils/formatCurrency";

export function DashboardSection() {
  const { user, userData, loading } = useUser();
  const router = useRouter();

  const { customerCount } = useCustomers();
  const { employeeCount } = useEmployees();
  const { confirmedSchedules, totalPreco } = useConfirmedSchedules();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return null;
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
  const id = userData?.id;
  const fullUrl = `${baseUrl}/estabelecimento/${id}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      toast.success("URL copiada para a área de transferência.");
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error("Erro ao copiar a URL.");
    }
  };


  return (
    <>
      <div className="flex flex-col gap-1.5">
        <HeadingText>
          Olá,{" "}
          <span className="font-semibold text-primary">
            {userData?.infos.nome}
          </span>
          !{" "}
        </HeadingText>
        <DescriptionText>
          Aqui estão algumas métricas importantes sobre o seu estabelecimento.
        </DescriptionText>
      </div>

      <SectionCards
        customerCount={customerCount}
        employeeCount={employeeCount}
        scheduleCount={confirmedSchedules.length}
        totalPreco={formatCurrency(totalPreco)}
      />

      <div className="flex flex-col gap-2 relative">
        <Label>Sua URL</Label>
        <div className="relative">
          <Button
            type="button"
            size="icon"
            variant="default"
            onClick={handleCopy}
            className="absolute h-11 w-11 left-0 rounded-r-none top-1/2 -translate-y-1/2"
          >
            <Copy size={16} />
          </Button>
          <Input readOnly value={fullUrl} className="pl-15 h-11" />
        </div>
      </div>

      <Separator />

      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div className="flex flex-col gap-1">
          <HeadingText>Lista de Funcionários</HeadingText>
          <DescriptionText>
            Visão geral de alguns dos funcionários já cadastrados no sistema.
          </DescriptionText>
        </div>

        <div className="mt-3 md:mt-0">
          <ButtonLink variant="default" href="/customers">
            Ver Tudo
          </ButtonLink>
        </div>
      </div>
      <EmployeeDisplay itemsPerPage={10} />
    </>
  );
}

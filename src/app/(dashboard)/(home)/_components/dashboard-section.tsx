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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy } from "lucide-react";
import { formatCurrency } from "@/utils/formatCurrency";
import { ScheduleDisplay } from "@/components/data-display/schedule-display";
import { useSchedules } from "@/hooks/useSchedules";
import { ServiceDisplayChart } from "@/components/data-display/service-display-chart";

export function DashboardSection() {
  const { user, userData, loading: loadingUser } = useUser();
  const router = useRouter();

  const { customerCount } = useCustomers();
  const { employeeCount } = useEmployees();
  const { confirmedSchedules, totalPreco } = useConfirmedSchedules();

  const { schedules } = useSchedules();

  const hojeStr = new Date().toISOString().split("T")[0];
  const hojeSchedules = schedules.filter((s) => s.data === hojeStr);

  useEffect(() => {
    if (!loadingUser && !user) {
      router.replace("/login");
    }
  }, [user, loadingUser, router]);

  if (loadingUser || !user) {
    return null;
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
  const id = userData?.id;
  const fullUrl = `${baseUrl}/estabelecimento/${id}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      toast.success("URL copiada para a área de transferência.");
    } catch {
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

      <div className="grid md:grid-cols-2 gap-4">
        <div className="grid gap-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="flex flex-col gap-1">
              <HeadingText>Agendamentos de hoje</HeadingText>
              <DescriptionText>
                Visão geral de alguns dos agendamentos de hoje.
              </DescriptionText>
            </div>
            <div className="mt-3 md:mt-0">
              <ButtonLink variant="default" href="/schedules">
                Ver Tudo
              </ButtonLink>
            </div>
          </div>
          <ScheduleDisplay
            paginated
            hideGroupTitles
            schedules={hojeSchedules}
          />
        </div>
        <ServiceDisplayChart />
      </div>
    </>
  );
}

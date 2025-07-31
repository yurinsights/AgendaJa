"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/user-context";
import { SectionCards } from "@/app/(dashboard)/(home)/_components/cards-section";
import { DescriptionText, HeadingText } from "@/components/ui/text";
import { Button, ButtonLink } from "@/components/ui/button";
import { useCustomers } from "@/hooks/useCustomers";
import { useEmployees } from "@/hooks/useEmployees";
import { useConfirmedSchedules } from "@/hooks/useConfirmedSchedules";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Copy, Instagram } from "lucide-react";
import { formatCurrency } from "@/utils/formatCurrency";
import { ScheduleDisplay } from "@/components/data-display/schedule-display";
import { useSchedules } from "@/hooks/useSchedules";
import { ServiceDisplayChart } from "@/components/data-display/service-display-chart";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";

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
      <div className="grid lg:grid-cols-3 2xl:grid-cols-4 gap-4">
        <div className="grid gap-3 lg:col-span-2 2xl:col-span-3">
          <div className="flex flex-col gap-1.5">
            <HeadingText>
              Olá,{" "}
              <span className="font-semibold text-primary">
                {userData?.infos.nome}
              </span>
              !{" "}
            </HeadingText>
            <DescriptionText className="mb-3">
              Aqui estão algumas métricas importantes sobre o seu
              estabelecimento.
            </DescriptionText>

            <SectionCards
              customerCount={customerCount}
              employeeCount={employeeCount}
              scheduleCount={confirmedSchedules.length}
              totalPreco={formatCurrency(totalPreco)}
            />
          </div>
        </div>
        <div className="grid md:grid-cols-1 lg:col-span-0 gap-4 relative">
          <ServiceDisplayChart />
        </div>
      </div>

      <Card className="grid gap-0 px-6 shadow-none bg-card-gradient mt-2">
        <div className="flex flex-col items-center justify-center gap-0 px-4">
          <Avatar className="w-16 h-16">
            <AvatarImage
              src={userData?.photo ?? ""}
              alt={userData?.infos?.nome ?? "Usuário"}
            />
            <AvatarFallback className="bg-primary text-white text-2xl">
              {userData?.infos?.nome?.charAt(0).toUpperCase() ?? "U"}
            </AvatarFallback>
          </Avatar>

          <div className="text-center mt-1">
            <div className="flex flex-row items-center">
              <h3 className="text-lg font-semibold">{userData?.infos?.nome}</h3>
              {userData?.socialLinks.instagram && (
                <Link
                  href={userData?.socialLinks.instagram ?? ""}
                  className="ml-2 text-sm text-muted-foreground"
                >
                  <Instagram size={20} />
                </Link>
              )}
            </div>
            <p className="text-sm capitalize text-primary">
              {userData?.plano ?? "Plano não definido"}
            </p>
          </div>
        </div>
        <div className="grid gap-3">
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
      </Card>

      <div className="grid gap-3 mt-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
          <div className="flex flex-col gap-1">
            <HeadingText>Próximos agendamentos</HeadingText>
            <DescriptionText>
              Veja os próximos agendamentos do seu estabelecimento.
            </DescriptionText>
          </div>
          <div className="mt-3 md:mt-0">
            <ButtonLink variant="default" href="/schedules">
              Ver Tudo
            </ButtonLink>
          </div>
        </div>
        {hojeSchedules && hojeSchedules.length > 0 ? (
          <ScheduleDisplay
            paginated
            hideGroupTitles
            schedules={hojeSchedules}
          />
        ) : (
          <p className=" text-muted-foreground mt-4">
            Nenhum agendamento para hoje.
          </p>
        )}
      </div>
    </>
  );
}

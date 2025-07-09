"use client";

import { SectionCards } from "@/app/(dashboard)/(home)/_components/cards-section";
import { DescriptionText, HeadingText} from "@/components/ui/text";
import { ButtonLink } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useUser } from "@/context/user-context";
import { useCustomers } from "@/hooks/useCustomers";
import { useEmployees } from "@/hooks/useEmployees";
import { useConfirmedSchedules } from "@/hooks/useConfirmedSchedules";
import { EmployeeDisplay } from "@/components/data-display/employee-display";

export function DashboardSection() {
  const { userData } = useUser();
  const { customerCount } = useCustomers();
  const { employeeCount } = useEmployees();
  const { confirmedSchedules } = useConfirmedSchedules();
  return (
    <>
      <HeadingText>
        Olá,{" "}
        <span className="font-semibold text-primary">
          {userData?.infos.nome}
        </span>
        !{" "}
      </HeadingText>

      <SectionCards
        customerCount={customerCount}
        employeeCount={employeeCount}
        scheduleCount={confirmedSchedules.length}
      />

      <Separator />

      <div className="flex md:flex-row items-center justify-between">
        <div className="flex flex-col gap-1">
          <HeadingText>Lista de Funcionários</HeadingText>
          <DescriptionText>
            Visão geral de alguns dos funcionários já cadastrados no sistema.
          </DescriptionText>
        </div>

        <ButtonLink variant="default" href="/customers">
          Ver Tudo
        </ButtonLink>
      </div>
      <EmployeeDisplay itemsPerPage={10} />
    </>
  );
}

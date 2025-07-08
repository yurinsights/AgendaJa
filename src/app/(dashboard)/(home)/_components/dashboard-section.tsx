"use client";

import { SectionCards } from "@/app/(dashboard)/(home)/_components/cards-section";
import { CustomerDisplay } from "@/components/data-display/customer-display";
import { HeadingText } from "@/components/ui/text";
import { ButtonLink } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useUser } from "@/context/user-context";
import { useCustomers } from "@/hooks/useCustomers";
import { useEmployees } from "@/hooks/useEmployees";
import { useSchedules } from "@/hooks/useSchedules";

export function DashboardSection() {
  const { userData } = useUser();
  const { customerCount } = useCustomers();
  const { employeeCount } = useEmployees();
  const { scheduleCount } = useSchedules();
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
        scheduleCount={scheduleCount}
      />

      <Separator />

      <div className="flex md:flex-row items-center justify-between">
        <HeadingText>Clientes</HeadingText>

        <ButtonLink variant="default" href="/customers">
          Ver Tudo
        </ButtonLink>
      </div>
      <CustomerDisplay itemsPerPage={10} />
    </>
  );
}

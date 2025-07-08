'use client';

import { SectionCards } from "@/app/(dashboard)/(home)/_components/cards-section";
import { CustomerDisplay } from "@/components/data-display/customer-display";
import { HeadingText } from "@/components/ui/text";
import { ButtonLink } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useUser } from "@/context/user-context";

export function DashboardSection() {
  const { userData } = useUser();
  return (
    <>
      <HeadingText>
        Olá,{" "}
        <span className="font-semibold text-primary">{userData?.infos.nome}</span>!{" "}
      </HeadingText>

      <SectionCards />

      <Separator />

      <div className="flex md:flex-row items-center justify-between">
        <HeadingText>Clientes</HeadingText>

        <ButtonLink variant="default" href="/customers">
          Ver Tudo
        </ButtonLink>
      </div>
      <CustomerDisplay paginated={true} itemsPerPage={10} />
    </>
  );
}

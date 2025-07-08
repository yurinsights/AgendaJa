import { Container } from "@/components/common/container";
import { SectionCards } from "@/components/sections/cards-section";
import { ClientTable } from "@/components/data-display/customer-table";
import { HeadingText } from "@/components/ui/text";
import { ButtonLink } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function DashboardSection() {
  return (
    <>
      <HeadingText>Olá, <span className="font-semibold text-primary">{"user"}</span>! </HeadingText>
      
      <SectionCards />

      <Separator />

      <div className="flex md:flex-row items-center justify-between">
        <HeadingText>Clientes</HeadingText>

        <ButtonLink variant="default" href="/customers">Ver Tudo</ButtonLink>
      </div>
      <ClientTable paginated={true} itemsPerPage={10} />
    </>
  );
}

import { Container } from "@/components/common/container";
import { SectionCards } from "@/components/section-cards";
import { ClientTable } from "@/components/common/client-table";
import { HeadingText } from "@/components/ui/text";
import { ButtonLink } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Page() {
  return (
    <Container>
      <HeadingText>Olá, {"user"}! </HeadingText>
      <SectionCards />

      <Separator />

      <div className="flex md:flex-row items-center justify-between">
        <HeadingText>Clientes</HeadingText>

        <ButtonLink variant="default" href="/customers">Ver Tudo</ButtonLink>
      </div>
      <ClientTable paginated={true} itemsPerPage={10} />
    </Container>
  );
}

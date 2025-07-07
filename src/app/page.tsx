import { Container } from "@/components/common/container";
import { SectionCards } from "@/components/section-cards";
import { ClientTable } from "@/components/common/client-table";
import { HeadingText } from "@/components/ui/text";

export default function Page() {
  return (
    <Container>
      <HeadingText>Olá, {"user"}! </HeadingText>
      <SectionCards />

      <ClientTable paginated={true} itemsPerPage={10} />
    </Container>
  );
}

import { Container } from "@/components/common/container";
import { SectionCards } from "@/components/section-cards";
import { ClientTable } from "@/components/common/client-table";

export default function Page() {
  return (
    <Container>
      <SectionCards />

      <ClientTable paginated={true} itemsPerPage={10} />
    </Container>
  );
}

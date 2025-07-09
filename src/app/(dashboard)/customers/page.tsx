import { Container } from "@/components/common/container";
import { CustomerSection } from "@/app/(dashboard)/customers/_components/customer-section";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clientes",
};


export default function Page() {
  return (
    <Container>
      <CustomerSection />
    </Container>
  );
}

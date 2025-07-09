import { Container } from "@/components/common/container";
import { ServiceSection } from "./_components/service-section";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Serviços",
};

export default function Page() {
  return (
    <Container>
      <ServiceSection />
    </Container>
  );
}

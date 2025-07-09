import { Container } from "@/components/common/container";
import { EmployeeSection } from "./_components/employee-section";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Funcionários",
};


export default function Page() {
  return (
    <Container>
      <EmployeeSection />
    </Container>
  );
}

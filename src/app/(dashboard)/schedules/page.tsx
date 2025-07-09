import { Container } from "@/components/common/container";
import { ScheduleSection } from "./_components/schedule-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agendamentos",
};

export default function Page() {
  return (
    <Container>
      <ScheduleSection />
    </Container>
  );
}

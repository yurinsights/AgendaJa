import { Container } from "@/components/common/container";
import { DashboardSection } from "@/app/(dashboard)/(home)/_components/dashboard-section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function Page() {
  return (
    <Container>
      <DashboardSection />
    </Container>
  );
}

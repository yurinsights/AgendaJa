import { Container } from "@/components/common/container";
import { DashboardContainer } from "@/containers/dashboard-container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function Page() {
  return (
    <Container>
      <DashboardContainer />
    </Container>
  );
}

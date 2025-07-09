import { Container } from "@/components/common/container";
import { CategorySection } from "./_components/category-section";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Categorias",
};


export default function Page() {
  return (
    <Container>
      <CategorySection />
    </Container>
  );
}

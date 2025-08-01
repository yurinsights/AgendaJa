import { Container } from "@/components/common/container";
import { CategoryContainer } from "@/containers/category/category-container";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Categorias",
};


export default function Page() {
  return (
    <Container>
      <CategoryContainer />
    </Container>
  );
}

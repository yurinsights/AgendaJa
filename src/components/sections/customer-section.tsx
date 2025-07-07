import { ClientTable } from "@/components/common/client-table";
import { Container } from "@/components/common/container";
import { HeadingText } from "@/components/ui/text";

export function CustomerSection() {
  return (
    <>
      <div className="flex flex-wrap flex-row justify-between">
        <HeadingText>Clientes</HeadingText>
      </div>

      <ClientTable paginated={true} itemsPerPage={20} />
    </>
  );
}

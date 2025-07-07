import { ClientTable } from "@/components/common/client-table";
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

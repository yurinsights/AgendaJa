import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { HeadingText } from "@/components/ui/text";
import { CategoryDisplay } from "@/components/data-display/category-display";
import { OpenModal } from "./actions/open-modal";
import { Category } from "@/types/category";

interface CategorySectionProps {
  categories: Category[];
  selectedCategory: Category | null;
  modalOpen: boolean;
  deleteModalOpen: boolean;
  setDeleteModalOpen: (open: boolean) => void;
  onCloseModal: () => void;
  onEdit: (category: Category) => void;
  onDelete: (categoryId: string) => void;
  onConfirmDelete: (categoryId: string) => void;
}

export function CategorySection({
  categories,
  selectedCategory,
  modalOpen,
  deleteModalOpen,
  setDeleteModalOpen,
  onCloseModal,
  onEdit,
  onDelete,
  onConfirmDelete,
}: CategorySectionProps) {
  return (
    <>
      <div className="flex flex-wrap flex-row justify-between">
        <HeadingText>Categorias</HeadingText>
        <Button
          onClick={() => {
            onEdit(null as any);
          }}
        >
          Nova Categoria
        </Button>
      </div>

      <CategoryDisplay
        paginated={true}
        itemsPerPage={20}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Excluir Categoria</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            Tem certeza que deseja excluir essa categoria? Esta ação é irreversível.
          </DialogDescription>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => onConfirmDelete(selectedCategory!.id!)}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <OpenModal
        category={selectedCategory}
        open={modalOpen}
        onOpenChange={onCloseModal}
      />
    </>
  );
}

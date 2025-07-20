"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/user-context";
import { useState } from "react";
import { CategoryDisplay } from "@/components/data-display/category-display";
import { HeadingText } from "@/components/ui/text";
import { OpenModal } from "./actions/open-modal";
import { Category } from "@/types/category";
import { Button } from "@/components/ui/button";
import { useCategories } from "@/hooks/useCategories";
import {
  DialogContent,
  DialogHeader,
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export function CategorySection() {
  const { user, loading } = useUser();
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const { categories, deleteCategory } = useCategories();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return null;
  }

  const handleEdit = (category: Category) => {
    setSelectedCategory(category);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedCategory(null);
  };

  const handleDeleteFromDisplay = (categoryId: string): Promise<void> => {
    return new Promise((resolve) => {
      const category = categories.find((c) => c.id === categoryId);
      if (!category) return resolve();

      setSelectedCategory(category);
      setDeleteModalOpen(true);
      resolve();
    });
  };

  const handleDelete = async (categoryId: string) => {
    try {
      await deleteCategory(categoryId);
      setDeleteModalOpen(false);
    } catch (err) {
      console.error("Erro ao excluir:", err);
    }
  };

  return (
    <>
      <div className="flex flex-wrap flex-row justify-between">
        <HeadingText>Categorias</HeadingText>
        <Button
          onClick={() => {
            setSelectedCategory(null);
            setModalOpen(true);
          }}
        >
          Nova Categoria
        </Button>
      </div>

      <CategoryDisplay
        paginated={true}
        itemsPerPage={20}
        onEdit={handleEdit}
        onDelete={handleDeleteFromDisplay}
      />

      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Excluir Categoria</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            Tem certeza que deseja excluir essa categoria? Esta ação é
            irreversível.
          </DialogDescription>
          <DialogFooter>
            <Button
              variant="secondary"
              onClick={() => setDeleteModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button onClick={() => handleDelete(selectedCategory!.id!)}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <OpenModal
        category={selectedCategory}
        open={modalOpen}
        onOpenChange={handleCloseModal}
      />
    </>
  );
}

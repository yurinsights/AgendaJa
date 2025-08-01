"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/user-context";
import { useCategories } from "@/hooks/useCategories";
import { Category } from "@/types/category";
import { CategorySection } from "@/components/sections/category/category-section";

export function CategoryContainer() {
  const { user, loading } = useUser();
  const router = useRouter();

  const { categories, deleteCategory } = useCategories();

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) return null;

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
    <CategorySection
      categories={categories}
      modalOpen={modalOpen}
      onCloseModal={handleCloseModal}
      onEdit={handleEdit}
      onDelete={handleDeleteFromDisplay}
      onConfirmDelete={handleDelete}
      deleteModalOpen={deleteModalOpen}
      setDeleteModalOpen={setDeleteModalOpen}
      selectedCategory={selectedCategory}
    />
  );
}

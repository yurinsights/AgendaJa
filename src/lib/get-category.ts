import type { Category } from "@/types/category";

export function getCategoryNameById(categories: Category[], id: string): string | undefined {
  return categories.find(cat => cat.id === id)?.nome;
}
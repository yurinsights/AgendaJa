export type CategoryInput = {
  nome: string;
  descricao?: string;
};

export type Category = CategoryInput & {
  id: string;
};
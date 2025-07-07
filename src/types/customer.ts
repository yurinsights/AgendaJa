export type CustomerInput = {
  nome: string;
  telefone: string;
  email?: string;
};

export type Customer = CustomerInput & {
  id: string;
};

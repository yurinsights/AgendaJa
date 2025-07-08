export type CustomerInput = {
  nome: string;
  telefone: string;
  email?: string;
  endereco?: string;
};

export type Customer = CustomerInput & {
  id: string;
};

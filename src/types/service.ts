export type ServiceInput = {
  nome: string;
  telefone: string;
  email?: string;
  endereco?: string;
  cpf?: string;
};

export type Service = ServiceInput & {
  id: string;
};

export type EmployeeInput = {
  nome: string;
  telefone: string;
  email?: string;
  endereco?: string;
  cpf?: string;
};

export type Employee = EmployeeInput & {
  id: string;
};

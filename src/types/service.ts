export type ServiceInput = {
  nome: string;
  descricao?: string;
  preco?: number;        
  duracao?: number;      
  categoriaId?: string; 
};

export type Service = ServiceInput & {
  id: string;
};

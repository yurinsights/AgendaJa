export interface ScheduleInput {
  cliente_id: string;
  funcionario_id: string;
  servico_id: string;
  data: string;          
  horario: string;        
  duracao: number;        
  preco: number;
  status: "confirmado" | "cancelado" | "pendente";
}

export interface Schedule extends ScheduleInput {
  id: string;
  criado_em?: unknown; 
}
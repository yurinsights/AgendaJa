export type DiasDaSemana =
  | "domingo"
  | "segunda"
  | "terca"
  | "quarta"
  | "quinta"
  | "sexta"
  | "sabado";

export type EstabelecimentoInfo = {
  infos: {
    nome: string;
    email: string;
    email_dono: string;
    telefone: string;
    telefone_dono: string;
    rua: string;
    numero: string;
    cidade: string;
    estado: string;
  };
  business: {
    horario_inicio: string;
    horario_fim: string;
    intervalo: number;
    dias_funcionamento: {
      [key in DiasDaSemana]: boolean;
    };
  };
  socialLinks: {
    instagram: string;
    facebook: string;
  };
};

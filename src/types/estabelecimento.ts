export type EstabelecimentoInfo = {
  category: string;
  photo: string;
  infos: {
    nome: string;
    email: string;
    email_dono?: string;
    telefone?: string;
    telefone_dono?: string;
    rua?: string;
    numero?: string;
    cidade?: string;
    estado?: string;
  };
  business: {
    horario_inicio: string;
    horario_fim: string;
    dias_funcionamento: string[];
    intervalo: number;
  };
  socialLinks: {
    facebook: string;
    instagram: string;
  };
};

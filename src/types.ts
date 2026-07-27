export interface Unidade {
  id: number;
  nome: string;
  endereco?: string;
}

export interface Segmento {
  id: number;
  nome: string;
}

export interface Sala {
  id: number;
  codigo: string;
  andar?: string;
  capacidade?: number;
  unidade?: Unidade;
}

export type StatusInstrutor = "ativo" | "inativo" | "sem_instrutor";

export interface Instrutor {
  id: number;
  nome: string;
  status: StatusInstrutor;
}

export interface Coordenador {
  id: number;
  nome: string;
}

export type SiglaTipo = "FIC" | "TÉCNICO" | "Aprendizagem";
export type Turno = "Matutino" | "Vespertino" | "Noturno" | "Integral";
export type StatusTurma =
  | "em_andamento"
  | "pendente"
  | "cancelada"
  | "encerrada";

export interface Uc {
  id: number;
  numeroUc: number;
  dataPrevista?: string;
  dataRealizada?: string;
  instrutor?: Instrutor;
  observacaoSede?: string;
  observacaoUnidade?: string;
}

export interface Substituicao {
  id: number;
  instrutorAnterior?: Instrutor;
  instrutorNovo: Instrutor;
  dataSubstituicao: string;
  mesReferencia: string;
  motivo?: string;
}

export interface PendenciaAlocacao {
  id: number;
  ucNumero: number;
  instrutorSugerido?: string;
  inicioUc?: string;
  turnoEnvio?: string;
  dataEnvio?: string;
  observacao?: string;
}

export interface Turma {
  id: number;
  codigo: string;
  nome: string;
  cargaHoraria: number;
  siglaTipo: SiglaTipo;
  turno: Turno;
  dataInicio: string;
  dataTermino: string;
  status: StatusTurma;
  turmaFlexivel?: boolean;
  observacoes?: string;
  unidade?: Unidade;
  segmento?: Segmento;
  sala?: Sala;
  instrutor?: Instrutor;
  coordenador?: Coordenador;
  dias?: { diaSemana: string }[];
  ucs?: Uc[];
  substituicoes?: Substituicao[];
  pendenciasAlocacao?: PendenciaAlocacao[];
}

import axios from "axios";
import type {
  Turma,
  Unidade,
  Segmento,
  Sala,
  Instrutor,
  Coordenador,
} from "./types";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3333";

export const api = axios.create({
  baseURL: API_URL,
});

// Turmas
export const listarTurmas = (filtros?: {
  status?: string;
  turno?: string;
  segmento?: string;
}) => api.get<Turma[]>("/turmas", { params: filtros }).then((r) => r.data);

export const buscarTurma = (id: number) =>
  api.get<Turma>(`/turmas/${id}`).then((r) => r.data);

export const criarTurma = (dados: Partial<Turma>) =>
  api.post<Turma>("/turmas", dados).then((r) => r.data);

export const atualizarTurma = (id: number, dados: Partial<Turma>) =>
  api.put<Turma>(`/turmas/${id}`, dados).then((r) => r.data);

export const removerTurma = (id: number) => api.delete(`/turmas/${id}`);

// Cadastros (lookups)
export const listarUnidades = () =>
  api.get<Unidade[]>("/unidades").then((r) => r.data);

export const listarSegmentos = () =>
  api.get<Segmento[]>("/segmentos").then((r) => r.data);

export const listarSalas = () => api.get<Sala[]>("/salas").then((r) => r.data);

export const listarInstrutores = () =>
  api.get<Instrutor[]>("/instrutores").then((r) => r.data);

export const listarCoordenadores = () =>
  api.get<Coordenador[]>("/coordenadores").then((r) => r.data);

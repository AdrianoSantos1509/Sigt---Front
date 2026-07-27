import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  buscarTurma,
  criarTurma,
  atualizarTurma,
  listarUnidades,
  listarSegmentos,
  listarSalas,
  listarInstrutores,
  listarCoordenadores,
} from "../api";
import type {
  Unidade,
  Segmento,
  Sala,
  Instrutor,
  Coordenador,
} from "../types";

const vazio = {
  codigo: "",
  nome: "",
  cargaHoraria: "",
  siglaTipo: "FIC",
  turno: "Noturno",
  dataInicio: "",
  dataTermino: "",
  status: "em_andamento",
  unidadeId: "",
  segmentoId: "",
  salaId: "",
  instrutorId: "",
  coordenadorId: "",
  observacoes: "",
};

export default function FormTurma() {
  const { id } = useParams();
  const editando = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(vazio);
  const [unidades, setUnidades] = useState<Unidade[]>([]);
  const [segmentos, setSegmentos] = useState<Segmento[]>([]);
  const [salas, setSalas] = useState<Sala[]>([]);
  const [instrutores, setInstrutores] = useState<Instrutor[]>([]);
  const [coordenadores, setCoordenadores] = useState<Coordenador[]>([]);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    listarUnidades().then(setUnidades);
    listarSegmentos().then(setSegmentos);
    listarSalas().then(setSalas);
    listarInstrutores().then(setInstrutores);
    listarCoordenadores().then(setCoordenadores);
  }, []);

  useEffect(() => {
    if (!id) return;
    buscarTurma(Number(id)).then((t) => {
      setForm({
        codigo: t.codigo,
        nome: t.nome,
        cargaHoraria: String(t.cargaHoraria),
        siglaTipo: t.siglaTipo,
        turno: t.turno,
        dataInicio: t.dataInicio?.slice(0, 10) || "",
        dataTermino: t.dataTermino?.slice(0, 10) || "",
        status: t.status,
        unidadeId: t.unidade ? String(t.unidade.id) : "",
        segmentoId: t.segmento ? String(t.segmento.id) : "",
        salaId: t.sala ? String(t.sala.id) : "",
        instrutorId: t.instrutor ? String(t.instrutor.id) : "",
        coordenadorId: t.coordenador ? String(t.coordenador.id) : "",
        observacoes: t.observacoes || "",
      });
    });
  }, [id]);

  function campo(name: keyof typeof vazio) {
    return {
      value: form[name],
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
      ) => setForm((f) => ({ ...f, [name]: e.target.value })),
    };
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSalvando(true);

    const payload = {
      codigo: form.codigo,
      nome: form.nome,
      cargaHoraria: Number(form.cargaHoraria),
      siglaTipo: form.siglaTipo,
      turno: form.turno,
      dataInicio: form.dataInicio,
      dataTermino: form.dataTermino,
      status: form.status,
      observacoes: form.observacoes,
      unidade: form.unidadeId ? { id: Number(form.unidadeId) } : undefined,
      segmento: form.segmentoId ? { id: Number(form.segmentoId) } : undefined,
      sala: form.salaId ? { id: Number(form.salaId) } : undefined,
      instrutor: form.instrutorId
        ? { id: Number(form.instrutorId) }
        : undefined,
      coordenador: form.coordenadorId
        ? { id: Number(form.coordenadorId) }
        : undefined,
    };

    try {
      if (editando) {
        await atualizarTurma(Number(id), payload as any);
        navigate(`/turmas/${id}`);
      } else {
        const nova = await criarTurma(payload as any);
        navigate(`/turmas/${nova.id}`);
      }
    } finally {
      setSalvando(false);
    }
  }

  return (
    <>
      <h1>{editando ? "Editar turma" : "Nova turma"}</h1>
      <p className="subtitle">
        {editando
          ? "Atualize os dados da turma"
          : "Preencha os dados para abrir uma nova turma"}
      </p>

      <form className="card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Código
            <input type="text" required {...campo("codigo")} />
          </label>
          <label>
            Nome da turma
            <input type="text" required {...campo("nome")} />
          </label>

          <label>
            Carga horária
            <input type="number" required {...campo("cargaHoraria")} />
          </label>
          <label>
            Sigla / tipo
            <select {...campo("siglaTipo")}>
              <option value="FIC">FIC</option>
              <option value="TÉCNICO">Técnico</option>
              <option value="Aprendizagem">Aprendizagem</option>
            </select>
          </label>

          <label>
            Turno
            <select {...campo("turno")}>
              <option value="Matutino">Matutino</option>
              <option value="Vespertino">Vespertino</option>
              <option value="Noturno">Noturno</option>
              <option value="Integral">Integral</option>
            </select>
          </label>
          <label>
            Status
            <select {...campo("status")}>
              <option value="em_andamento">Em andamento</option>
              <option value="pendente">Pendente</option>
              <option value="cancelada">Cancelada</option>
              <option value="encerrada">Encerrada</option>
            </select>
          </label>

          <label>
            Data de início
            <input type="date" required {...campo("dataInicio")} />
          </label>
          <label>
            Data de término
            <input type="date" required {...campo("dataTermino")} />
          </label>

          <label>
            Unidade
            <select {...campo("unidadeId")}>
              <option value="">Selecione</option>
              {unidades.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.nome}
                </option>
              ))}
            </select>
          </label>
          <label>
            Segmento
            <select {...campo("segmentoId")}>
              <option value="">Selecione</option>
              {segmentos.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nome}
                </option>
              ))}
            </select>
          </label>

          <label>
            Sala
            <select {...campo("salaId")}>
              <option value="">Sem sala definida</option>
              {salas.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.codigo}
                </option>
              ))}
            </select>
          </label>
          <label>
            Instrutor
            <select {...campo("instrutorId")}>
              <option value="">Sem instrutor</option>
              {instrutores.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.nome}
                </option>
              ))}
            </select>
          </label>

          <label>
            Coordenador
            <select {...campo("coordenadorId")}>
              <option value="">Selecione</option>
              {coordenadores.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nome}
                </option>
              ))}
            </select>
          </label>

          <label className="full">
            Observações
            <input type="text" {...campo("observacoes")} />
          </label>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
          <button className="btn" type="submit" disabled={salvando}>
            {salvando ? "Salvando…" : "Salvar turma"}
          </button>
          <button
            type="button"
            className="btn secondary"
            onClick={() => navigate(-1)}
          >
            Cancelar
          </button>
        </div>
      </form>
    </>
  );
}

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { buscarTurma, removerTurma } from "../api";
import type { Turma } from "../types";

export default function DetalheTurma() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [turma, setTurma] = useState<Turma | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (!id) return;
    buscarTurma(Number(id))
      .then(setTurma)
      .finally(() => setCarregando(false));
  }, [id]);

  async function handleRemover() {
    if (!turma) return;
    if (!confirm(`Remover a turma ${turma.codigo}?`)) return;
    await removerTurma(turma.id);
    navigate("/turmas");
  }

  if (carregando) return <p className="empty-state">Carregando…</p>;
  if (!turma) return <p className="empty-state">Turma não encontrada.</p>;

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <h1>{turma.nome}</h1>
          <p className="subtitle">
            {turma.codigo} · {turma.segmento?.nome}
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            className="btn secondary"
            onClick={() => navigate(`/turmas/${turma.id}/editar`)}
          >
            Editar
          </button>
          <button className="btn danger" onClick={handleRemover}>
            Remover
          </button>
        </div>
      </div>

      <div className="grid cols-3" style={{ marginBottom: 20 }}>
        <div className="card">
          <h2>Cronograma</h2>
          <p className="subtitle" style={{ margin: 0 }}>
            Início: {new Date(turma.dataInicio).toLocaleDateString("pt-BR")}
          </p>
          <p className="subtitle" style={{ margin: 0 }}>
            Término: {new Date(turma.dataTermino).toLocaleDateString("pt-BR")}
          </p>
          <p className="subtitle" style={{ margin: 0 }}>
            Turno: {turma.turno} · CH: {turma.cargaHoraria}h
          </p>
        </div>
        <div className="card">
          <h2>Instrutor e sala</h2>
          <p className="subtitle" style={{ margin: 0 }}>
            Instrutor: {turma.instrutor?.nome || "Sem instrutor"}
          </p>
          <p className="subtitle" style={{ margin: 0 }}>
            Sala: {turma.sala?.codigo || "-"}
          </p>
          <p className="subtitle" style={{ margin: 0 }}>
            Coordenador: {turma.coordenador?.nome || "-"}
          </p>
        </div>
        <div className="card">
          <h2>Status</h2>
          <span className={`badge ${turma.status}`}>{turma.status}</span>
          <p className="subtitle" style={{ marginTop: 8 }}>
            {turma.turmaFlexivel ? "Turma flexível" : "Turma regular"}
          </p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <h2>Módulos (UCs)</h2>
        {!turma.ucs?.length ? (
          <p className="subtitle">Nenhuma UC cadastrada para esta turma.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>UC</th>
                <th>Data prevista</th>
                <th>Data realizada</th>
                <th>Instrutor</th>
              </tr>
            </thead>
            <tbody>
              {turma.ucs.map((uc) => (
                <tr key={uc.id}>
                  <td>UC {uc.numeroUc}</td>
                  <td>
                    {uc.dataPrevista
                      ? new Date(uc.dataPrevista).toLocaleDateString("pt-BR")
                      : "-"}
                  </td>
                  <td>
                    {uc.dataRealizada
                      ? new Date(uc.dataRealizada).toLocaleDateString("pt-BR")
                      : "-"}
                  </td>
                  <td>{uc.instrutor?.nome || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h2>Substituições</h2>
        {!turma.substituicoes?.length ? (
          <p className="subtitle">Nenhuma substituição registrada.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Data</th>
                <th>De</th>
                <th>Para</th>
                <th>Motivo</th>
              </tr>
            </thead>
            <tbody>
              {turma.substituicoes.map((s) => (
                <tr key={s.id}>
                  <td>
                    {new Date(s.dataSubstituicao).toLocaleDateString("pt-BR")}
                  </td>
                  <td>{s.instrutorAnterior?.nome || "-"}</td>
                  <td>{s.instrutorNovo?.nome}</td>
                  <td>{s.motivo || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

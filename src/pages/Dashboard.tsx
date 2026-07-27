import { useEffect, useState } from "react";
import { listarTurmas } from "../api";
import type { Turma } from "../types";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    listarTurmas()
      .then(setTurmas)
      .finally(() => setCarregando(false));
  }, []);

  const emAndamento = turmas.filter((t) => t.status === "em_andamento");
  const pendentes = turmas.filter((t) => t.status === "pendente");
  const totalPendenciasUc = turmas.reduce(
    (soma, t) => soma + (t.pendenciasAlocacao?.length || 0),
    0
  );

  const proximosTerminos = [...emAndamento]
    .sort(
      (a, b) =>
        new Date(a.dataTermino).getTime() - new Date(b.dataTermino).getTime()
    )
    .slice(0, 5);

  return (
    <>
      <h1>Dashboard</h1>
      <p className="subtitle">Visão geral das turmas do CEP Taguatinga</p>

      <div className="grid cols-4" style={{ marginBottom: 28 }}>
        <div className="stat">
          <div className="value">{carregando ? "…" : emAndamento.length}</div>
          <div className="label">Turmas em andamento</div>
        </div>
        <div className="stat">
          <div className="value">{carregando ? "…" : pendentes.length}</div>
          <div className="label">Turmas pendentes</div>
        </div>
        <div className="stat">
          <div className="value">{carregando ? "…" : totalPendenciasUc}</div>
          <div className="label">Pendências de alocação</div>
        </div>
        <div className="stat">
          <div className="value">{carregando ? "…" : turmas.length}</div>
          <div className="label">Total de turmas cadastradas</div>
        </div>
      </div>

      <div className="card">
        <h2>Próximos términos</h2>
        {carregando ? (
          <p className="subtitle">Carregando…</p>
        ) : proximosTerminos.length === 0 ? (
          <p className="subtitle">Nenhuma turma em andamento no momento.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Turma</th>
                <th>Término</th>
                <th>Turno</th>
              </tr>
            </thead>
            <tbody>
              {proximosTerminos.map((t) => (
                <tr key={t.id}>
                  <td>
                    <Link to={`/turmas/${t.id}`}>{t.codigo}</Link>
                  </td>
                  <td>{t.nome}</td>
                  <td>{new Date(t.dataTermino).toLocaleDateString("pt-BR")}</td>
                  <td>{t.turno}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

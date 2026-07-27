import { useEffect, useState } from "react";
import { listarTurmas } from "../api";
import type { Turma } from "../types";
import { useNavigate } from "react-router-dom";

const STATUS_LABEL: Record<string, string> = {
  em_andamento: "Em andamento",
  pendente: "Pendente",
  cancelada: "Cancelada",
  encerrada: "Encerrada",
};

export default function ListaTurmas() {
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [status, setStatus] = useState("");
  const [turno, setTurno] = useState("");
  const navigate = useNavigate();

  function carregar() {
    setCarregando(true);
    listarTurmas({ status: status || undefined, turno: turno || undefined })
      .then(setTurmas)
      .finally(() => setCarregando(false));
  }

  useEffect(() => {
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, turno]);

  return (
    <>
      <h1>Turmas</h1>
      <p className="subtitle">
        Cadastro e acompanhamento de todas as turmas do CEP Taguatinga
      </p>

      <div className="toolbar">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Todos os status</option>
          <option value="em_andamento">Em andamento</option>
          <option value="pendente">Pendente</option>
          <option value="cancelada">Cancelada</option>
          <option value="encerrada">Encerrada</option>
        </select>
        <select value={turno} onChange={(e) => setTurno(e.target.value)}>
          <option value="">Todos os turnos</option>
          <option value="Matutino">Matutino</option>
          <option value="Vespertino">Vespertino</option>
          <option value="Noturno">Noturno</option>
          <option value="Integral">Integral</option>
        </select>
        <div style={{ flex: 1 }} />
        <button className="btn" onClick={() => navigate("/turmas/nova")}>
          + Nova turma
        </button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        {carregando ? (
          <p className="empty-state">Carregando turmas…</p>
        ) : turmas.length === 0 ? (
          <p className="empty-state">Nenhuma turma encontrada com esses filtros.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Nome</th>
                <th>Segmento</th>
                <th>Turno</th>
                <th>Início</th>
                <th>Término</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {turmas.map((t) => (
                <tr key={t.id} onClick={() => navigate(`/turmas/${t.id}`)}>
                  <td>{t.codigo}</td>
                  <td>{t.nome}</td>
                  <td>{t.segmento?.nome}</td>
                  <td>{t.turno}</td>
                  <td>{new Date(t.dataInicio).toLocaleDateString("pt-BR")}</td>
                  <td>{new Date(t.dataTermino).toLocaleDateString("pt-BR")}</td>
                  <td>
                    <span className={`badge ${t.status}`}>
                      {STATUS_LABEL[t.status] || t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

import { useEffect, useState } from "react";
import { listarTurmas } from "../api";
import type { Turma } from "../types";
import { Link } from "react-router-dom";

export default function Calendario() {
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    listarTurmas()
      .then((dados) =>
        setTurmas(
          [...dados].sort(
            (a, b) =>
              new Date(a.dataInicio).getTime() -
              new Date(b.dataInicio).getTime()
          )
        )
      )
      .finally(() => setCarregando(false));
  }, []);

  const hoje = new Date();

  return (
    <>
      <h1>Calendário</h1>
      <p className="subtitle">
        Início e término de todas as turmas, ordenados por data
      </p>

      <div className="card" style={{ padding: 0 }}>
        {carregando ? (
          <p className="empty-state">Carregando…</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Turma</th>
                <th>Início</th>
                <th>Término</th>
                <th>Situação</th>
              </tr>
            </thead>
            <tbody>
              {turmas.map((t) => {
                const inicio = new Date(t.dataInicio);
                const termino = new Date(t.dataTermino);
                const emCurso = inicio <= hoje && termino >= hoje;
                const futura = inicio > hoje;

                return (
                  <tr key={t.id}>
                    <td>
                      <Link to={`/turmas/${t.id}`}>
                        {t.codigo} · {t.nome}
                      </Link>
                    </td>
                    <td>{inicio.toLocaleDateString("pt-BR")}</td>
                    <td>{termino.toLocaleDateString("pt-BR")}</td>
                    <td>
                      {emCurso
                        ? "Em curso"
                        : futura
                        ? "A iniciar"
                        : "Concluída"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
